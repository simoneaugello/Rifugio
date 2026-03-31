import { NextRequest, NextResponse } from 'next/server';
import { dbAll, dbGet } from '@/lib/db';

interface Animal {
  id: number;
  name: string;
  species: string;
  breed: string;
  age: string;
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

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const row = await dbGet<Animal>(`
      SELECT a.id, a.name, a.species, a.breed, a.age, a.sex, a.sterilized,
             a.health_booklet, a.microchip, a.health_issues, a.diet, a.status, a.size, a.cover_image, a.created_at
      FROM animals a
      WHERE a.id = ?
    `, [id]);

    if (!row) return NextResponse.json({ error: 'Animale non trovato' }, { status: 404 });

    const media = await dbAll<MediaRow>(
      'SELECT url FROM media WHERE animal_id = ? ORDER BY sort_order ASC, id ASC',
      [id]
    );

    return NextResponse.json({
      ...row,
      sterilized: !!row.sterilized,
      health_booklet: !!row.health_booklet,
      microchip: !!row.microchip,
      images: media.map((m) => m.url),
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
