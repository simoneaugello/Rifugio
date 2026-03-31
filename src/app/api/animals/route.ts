import { NextRequest, NextResponse } from 'next/server';
import { dbAll } from '@/lib/db';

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
  status: string;
  size: string;
  cover_image: string;
  created_at: string;
  media_urls: string | null;
}

interface MediaRow {
  url: string;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const species = searchParams.get('species');
    const status = searchParams.get('status');
    const size = searchParams.get('size');

    const where: string[] = [];
    const params: string[] = [];

    if (species) { 
      where.push('a.species = ?'); 
      params.push(species); 
    }
    
    if (status) { 
      // Handle backwards compatibility for "In stallo" -> "Cani in pensione"
      if (status.toLowerCase() === 'cani in pensione') {
        where.push('(LOWER(a.status) = LOWER(?) OR LOWER(a.status) = "in stallo")'); 
        params.push(status); 
      } else {
        where.push('LOWER(a.status) = LOWER(?)'); 
        params.push(status); 
      }
    }
    
    if (size) { 
      where.push('a.size = ?'); 
      params.push(size); 
    }

    const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';

    const rows = await dbAll<Animal>(`
      SELECT a.id, a.name, a.species, a.breed, a.age, a.birth_date, a.sex, a.sterilized,
             a.health_booklet, a.microchip, a.health_issues, a.diet, a.status, a.size, a.cover_image, a.created_at
      FROM animals a
      ${whereClause}
      ORDER BY a.created_at DESC
    `, params);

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
