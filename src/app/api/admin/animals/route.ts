import { NextRequest, NextResponse } from 'next/server';
import { checkAdminAuth } from '@/lib/adminAuth';
import { saveOptimizedImage } from '@/lib/imageUpload';
import { supabase } from '@/lib/supabaseAdmin';
import { DISTANCE_ADOPTION_STATUS, isDistanceAdoptionAnimal } from '@/lib/animalGroups';

const ALLOWED_SPECIES = new Set(['Cane', 'Gatto', 'Cavallo', 'Asino']);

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
  animal_id: number;
  url: string;
}

// GET all animals (Admin - includes past_history)
export async function GET(request: NextRequest) {
  const authError = checkAdminAuth(request);
  if (authError) return authError;

  try {
    const { searchParams } = new URL(request.url);
    const group = searchParams.get('group');

    let query = supabase.from('animals').select('*').order('created_at', { ascending: false });
    if (group === 'distanza') {
      query = query.eq('status', DISTANCE_ADOPTION_STATUS).eq('species', 'Cane');
    } else if (group === 'animali') {
      query = query.in('species', ['Cane', 'Gatto']);
    } else if (group === 'scuderia') {
      query = query.in('species', ['Cavallo', 'Asino']);
    }
    const { data: rows, error } = await query;
    if (error) throw error;

    const filteredRows =
      group === 'animali'
        ? (rows || []).filter((r) => !isDistanceAdoptionAnimal(r))
        : rows || [];

    const ids = filteredRows.map((r) => r.id);
    const { data: mediaRows, error: mediaError } = ids.length
      ? await supabase
          .from('media')
          .select('animal_id,url')
          .in('animal_id', ids)
          .order('sort_order', { ascending: true })
          .order('id', { ascending: true })
      : { data: [], error: null };
    if (mediaError) throw mediaError;

    const mediaByAnimal = new Map<number, string[]>();
    (mediaRows as MediaRow[]).forEach((m) => {
      const current = mediaByAnimal.get(m.animal_id) || [];
      current.push(m.url);
      mediaByAnimal.set(m.animal_id, current);
    });

    const animals = filteredRows.map((r) => ({
      ...r,
      sterilized: !!r.sterilized,
      health_booklet: !!r.health_booklet,
      microchip: !!r.microchip,
      images: mediaByAnimal.get(r.id) || [],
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
    if (!ALLOWED_SPECIES.has(species)) {
      return NextResponse.json({ error: 'Specie non valida.' }, { status: 400 });
    }

    // Handle file uploads
    const files = formData.getAll('images') as File[];
    let cover: string | null = null;
    const uploadedUrls: string[] = [];

    for (const file of files) {
      if (file.size > 0) {
        const url = await saveOptimizedImage(file);
        uploadedUrls.push(url);
        if (!cover) cover = url;
      }
    }

    const { data: inserted, error: insertError } = await supabase
      .from('animals')
      .insert({
        name,
        species,
        breed,
        age,
        birth_date,
        sex,
        sterilized: !!sterilized,
        health_booklet: !!health_booklet,
        microchip: !!microchip,
        health_issues,
        diet,
        past_history,
        status,
        size,
        cover_image: cover,
      })
      .select('id')
      .single();
    if (insertError) throw insertError;

    const animalId = inserted.id;
    for (let i = 0; i < uploadedUrls.length; i++) {
      const url = uploadedUrls[i];
      const { error: mediaInsertError } = await supabase
        .from('media')
        .insert({ animal_id: animalId, url, sort_order: i });
      if (mediaInsertError) throw mediaInsertError;
    }

    return NextResponse.json({ id: animalId, message: 'Animale creato con successo!' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
