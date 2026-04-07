import { NextRequest, NextResponse } from 'next/server';
import { checkAdminAuth } from '@/lib/adminAuth';
import { unlink } from 'fs/promises';
import path from 'path';
import { saveOptimizedImage } from '@/lib/imageUpload';
import { supabase } from '@/lib/supabaseAdmin';

const ALLOWED_SPECIES = new Set(['Cane', 'Gatto', 'Cavallo', 'Asino']);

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

    if (!name || !species) {
      return NextResponse.json({ error: 'Nome e specie sono obbligatori.' }, { status: 400 });
    }
    if (!ALLOWED_SPECIES.has(species)) {
      return NextResponse.json({ error: 'Specie non valida.' }, { status: 400 });
    }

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
        const url = await saveOptimizedImage(file);
        uploadedUrls.push(url);
        if (!cover) cover = url;
      }
    }

    const payload: Record<string, unknown> = {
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
    };
    if (cover) payload.cover_image = cover;

    const { error: updateError } = await supabase.from('animals').update(payload).eq('id', Number(id));
    if (updateError) throw updateError;

    for (const url of removedImages) {
      if (url.startsWith('/uploads/')) {
        try {
          await unlink(path.join(process.cwd(), 'public', url));
        } catch (e) {
          console.error('Error deleting image file:', e);
        }
      }
      const { error: deleteMediaError } = await supabase
        .from('media')
        .delete()
        .eq('animal_id', Number(id))
        .eq('url', url);
      if (deleteMediaError) throw deleteMediaError;
    }

    let nextOrder = 0;
    for (const url of orderedExistingImages) {
      if (!removedImages.includes(url)) {
        const { error: reorderError } = await supabase
          .from('media')
          .update({ sort_order: nextOrder })
          .eq('animal_id', Number(id))
          .eq('url', url);
        if (reorderError) throw reorderError;
        nextOrder += 1;
      }
    }

    for (const url of uploadedUrls) {
      const { error: insertMediaError } = await supabase
        .from('media')
        .insert({ animal_id: Number(id), url, sort_order: nextOrder });
      if (insertMediaError) throw insertMediaError;
      nextOrder += 1;
    }

    // Reset cover_image to the first available media to prevent broken covers if the old one was deleted
    const { data: firstMedia, error: firstMediaError } = await supabase
      .from('media')
      .select('url')
      .eq('animal_id', Number(id))
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true })
      .limit(1)
      .maybeSingle();
    if (firstMediaError) throw firstMediaError;
    const { error: coverUpdateError } = await supabase
      .from('animals')
      .update({ cover_image: firstMedia?.url || null })
      .eq('id', Number(id));
    if (coverUpdateError) throw coverUpdateError;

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

    const { data: media, error: mediaError } = await supabase
      .from('media')
      .select('url')
      .eq('animal_id', Number(id));
    if (mediaError) throw mediaError;
    
    for (const m of media || []) {
      if (m.url.startsWith('/uploads/')) {
        try {
          await unlink(path.join(process.cwd(), 'public', m.url));
        } catch (e) {
          console.error('Error deleting image file:', e);
        }
      }
    }

    const { error: deleteError } = await supabase.from('animals').delete().eq('id', Number(id));
    if (deleteError) throw deleteError;
    return NextResponse.json({ message: 'Animale eliminato.' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
