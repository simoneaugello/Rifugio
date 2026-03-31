import { NextRequest, NextResponse } from 'next/server';
import { dbRun, dbGet, dbAll } from '@/lib/db';
import { checkAdminAuth } from '@/lib/adminAuth';
import { writeFile, unlink } from 'fs/promises';
import path from 'path';

// PUT update animal
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = checkAdminAuth(request);
  if (authError) return authError;

  try {
    const { id } = await params;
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

    // Handle file uploads
    const files = formData.getAll('images') as File[];
    const removedImagesJson = formData.get('removed_images') as string || '[]';
    const removedImages = JSON.parse(removedImagesJson) as string[];
    const orderedExistingJson = formData.get('ordered_existing_images') as string || '[]';
    const orderedExistingImages = JSON.parse(orderedExistingJson) as string[];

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

    const coverQuery = cover ? ', cover_image = ?' : '';
    const sqlParams: (string | number | null)[] = [name, species, breed, age, birth_date, sex, sterilized, health_booklet, microchip, health_issues, diet, past_history, status, size];
    if (cover) sqlParams.push(cover);
    sqlParams.push(id);

    await dbRun(
      `UPDATE animals SET name=?, species=?, breed=?, age=?, birth_date=?, sex=?, sterilized=?, health_booklet=?, microchip=?, health_issues=?, diet=?, past_history=?, status=?, size=?${coverQuery} WHERE id=?`,
      sqlParams
    );

    for (const url of removedImages) {
      if (url.startsWith('/uploads/')) {
        try {
          await unlink(path.join(process.cwd(), 'public', url));
        } catch (e) {
          console.error('Error deleting image file:', e);
        }
      }
      await dbRun('DELETE FROM media WHERE animal_id = ? AND url = ?', [id, url]);
    }

    let nextOrder = 0;
    for (const url of orderedExistingImages) {
      if (!removedImages.includes(url)) {
        await dbRun('UPDATE media SET sort_order = ? WHERE animal_id = ? AND url = ?', [nextOrder, id, url]);
        nextOrder += 1;
      }
    }

    for (const url of uploadedUrls) {
      await dbRun(`INSERT INTO media (animal_id, url, sort_order) VALUES (?, ?, ?)`, [id, url, nextOrder]);
      nextOrder += 1;
    }

    // Reset cover_image to the first available media to prevent broken covers if the old one was deleted
    const firstMedia = await dbGet('SELECT url FROM media WHERE animal_id = ? ORDER BY sort_order ASC, id ASC LIMIT 1', [id]);
    await dbRun('UPDATE animals SET cover_image = ? WHERE id = ?', [(firstMedia as any)?.url || null, id]);

    return NextResponse.json({ message: 'Animale aggiornato con successo!' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// DELETE animal
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = checkAdminAuth(request);
  if (authError) return authError;

  try {
    const { id } = await params;

    const media = await dbAll('SELECT url FROM media WHERE animal_id = ?', [id]);
    
    for (const m of media as any[]) {
      if (m.url.startsWith('/uploads/')) {
        try {
          await unlink(path.join(process.cwd(), 'public', m.url));
        } catch (e) {
          console.error('Error deleting image file:', e);
        }
      }
    }

    await dbRun(`DELETE FROM animals WHERE id = ?`, [id]);
    return NextResponse.json({ message: 'Animale eliminato.' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
