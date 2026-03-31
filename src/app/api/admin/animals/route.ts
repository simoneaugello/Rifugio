import { NextRequest, NextResponse } from 'next/server';
import { dbAll, dbRun } from '@/lib/db';
import { checkAdminAuth } from '@/lib/adminAuth';
import { writeFile } from 'fs/promises';
import path from 'path';

interface Animal {
  id: number;
  name: string;
  species: string;
  breed: string;
  age: string;
  birth_date: string | null;
  sex: string;
  sterilized: number;
  health_booklet: number;
  microchip: number;
  health_issues: string;
  diet: string;
  past_history: string;
  status: string;
  size: string;
  cover_image: string;
  created_at: string;
  media_urls: string | null;
}

interface MediaRow {
  url: string;
}

// GET all animals (Admin - includes past_history)
export async function GET(request: NextRequest) {
  const authError = checkAdminAuth(request);
  if (authError) return authError;

  try {
    const rows = await dbAll<Animal>('SELECT * FROM animals ORDER BY created_at DESC');
    const animals = await Promise.all(rows.map(async (r) => {
      const media = await dbAll<MediaRow>(
        'SELECT url FROM media WHERE animal_id = ? ORDER BY sort_order ASC, id ASC',
        [r.id]
      );
      return {
        ...r,
        sterilized: !!r.sterilized,
        health_booklet: !!r.health_booklet,
        microchip: !!r.microchip,
        images: media.map((m) => m.url),
      };
    }));

    return NextResponse.json(animals);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// POST create new animal
export async function POST(request: NextRequest) {
  const authError = checkAdminAuth(request);
  if (authError) return authError;

  try {
    const formData = await request.formData();
    const name = formData.get('name') as string;
    const species = formData.get('species') as string;
    const breed = formData.get('breed') as string || '';
    const age = formData.get('age') as string || '';
    const birth_date = formData.get('birth_date') as string || null;
    const sex = formData.get('sex') as string || '';
    const sterilized = formData.get('sterilized') === 'true' ? 1 : 0;
    const health_booklet = formData.get('health_booklet') === 'true' ? 1 : 0;
    const microchip = formData.get('microchip') === 'true' ? 1 : 0;
    const health_issues = formData.get('health_issues') as string || '';
    const diet = formData.get('diet') as string || '';
    const past_history = formData.get('past_history') as string || '';
    const status = formData.get('status') as string || 'Disponibile';
    const size = formData.get('size') as string || '';

    if (!name || !species) {
      return NextResponse.json({ error: 'Nome e specie sono obbligatori.' }, { status: 400 });
    }

    // Handle file uploads
    const files = formData.getAll('images') as File[];
    let cover: string | null = null;
    const uploadedUrls: string[] = [];

    for (const file of files) {
      if (file.size > 0) {
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
        const uploadPath = path.join(process.cwd(), 'public', 'uploads', safeName);
        await writeFile(uploadPath, buffer);
        const url = `/uploads/${safeName}`;
        uploadedUrls.push(url);
        if (!cover) cover = url;
      }
    }

    const result = await dbRun(
      `INSERT INTO animals (name, species, breed, age, birth_date, sex, sterilized, health_booklet, microchip, health_issues, diet, past_history, status, size, cover_image)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, species, breed, age, birth_date, sex, sterilized, health_booklet, microchip, health_issues, diet, past_history, status, size, cover]
    );

    const animalId = result.lastID;
    for (let i = 0; i < uploadedUrls.length; i++) {
      const url = uploadedUrls[i];
      await dbRun(`INSERT INTO media (animal_id, url, sort_order) VALUES (?, ?, ?)`, [animalId, url, i]);
    }

    return NextResponse.json({ id: animalId, message: 'Animale creato con successo!' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
