import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';
import { DISTANCE_ADOPTION_STATUS, isDistanceAdoptionAnimal } from '@/lib/animalGroups';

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
  animal_id: number;
  url: string;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const group = searchParams.get('group');
    const species = searchParams.get('species');
    const status = searchParams.get('status');
    const size = searchParams.get('size');

    let query = supabase
      .from('animals')
      .select('id,name,species,breed,age,birth_date,sex,sterilized,health_booklet,microchip,health_issues,diet,status,size,cover_image,created_at')
      .order('created_at', { ascending: false });

    if (group === 'distanza') {
      query = query.eq('status', DISTANCE_ADOPTION_STATUS).eq('species', 'Cane');
    } else if (group === 'animali') {
      query = query.in('species', ['Cane', 'Gatto']);
    } else if (group === 'scuderia') {
      query = query.in('species', ['Cavallo', 'Asino']);
    }
    if (species) query = query.eq('species', species);
    if (size) query = query.eq('size', size);
    if (status) {
      if (status.toLowerCase() === 'cani in pensione') {
        query = query.or('status.ilike.cani in pensione,status.ilike.in stallo');
      } else {
        query = query.ilike('status', status);
      }
    }

    const { data: rows, error } = await query;
    if (error) throw error;

    const filteredRows =
      group === 'animali'
        ? (rows || []).filter((r) => !isDistanceAdoptionAnimal(r))
        : rows || [];

    const animalIds = filteredRows.map((r) => r.id);
    const { data: mediaRows, error: mediaError } = animalIds.length
      ? await supabase.from('media').select('animal_id,url').in('animal_id', animalIds).order('sort_order', { ascending: true }).order('id', { ascending: true })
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
