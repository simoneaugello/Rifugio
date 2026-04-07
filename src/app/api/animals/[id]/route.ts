import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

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
    const idNum = Number(id);
    const { data: row, error } = await supabase
      .from('animals')
      .select('id,name,species,breed,age,sex,sterilized,health_booklet,microchip,health_issues,diet,status,size,cover_image,created_at')
      .eq('id', idNum)
      .maybeSingle();
    if (error) throw error;

    if (!row) return NextResponse.json({ error: 'Animale non trovato' }, { status: 404 });

    const { data: media, error: mediaError } = await supabase
      .from('media')
      .select('url')
      .eq('animal_id', idNum)
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true });
    if (mediaError) throw mediaError;

    return NextResponse.json({
      ...row,
      sterilized: !!row.sterilized,
      health_booklet: !!row.health_booklet,
      microchip: !!row.microchip,
      images: (media || []).map((m) => m.url),
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
