import { NextRequest, NextResponse } from 'next/server';
import { checkAdminAuth } from '@/lib/adminAuth';
import { unlink } from 'fs/promises';
import path from 'path';
import { saveOptimizedImage } from '@/lib/imageUpload';
import { supabase } from '@/lib/supabaseAdmin';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = checkAdminAuth(request);
  if (authError) return authError;

  const { id: idStr } = await params;
  const id = parseInt(idStr);

  try {
    const formData = await request.formData();
    const name = formData.get('name') as string;
    const price = formData.get('price') as string || '0';
    const description = formData.get('description') as string || '';
    const newImages = formData.getAll('images') as File[];
    const removedImagesJson = formData.get('removed_images') as string || '[]';
    const removedImages = JSON.parse(removedImagesJson) as string[];
    const orderedExistingJson = formData.get('ordered_existing_images') as string || '[]';
    const orderedExistingImages = JSON.parse(orderedExistingJson) as string[];

    if (!name) {
      return NextResponse.json({ error: 'Il nome è obbligatorio.' }, { status: 400 });
    }

    // 1. Update product basic details
    const { error: updateError } = await supabase
      .from('products')
      .update({ name, price, description })
      .eq('id', id);
    if (updateError) throw updateError;

    // 2. Remove specified images
    for (const url of removedImages) {
      if (url.startsWith('/uploads/')) {
        try {
          await unlink(path.join(process.cwd(), 'public', url));
        } catch (e) {
          console.error('Error deleting image file:', e);
        }
      }
      const { error: removeError } = await supabase
        .from('product_media')
        .delete()
        .eq('product_id', id)
        .eq('url', url);
      if (removeError) throw removeError;
    }

    let nextOrder = 0;
    for (const url of orderedExistingImages) {
      if (!removedImages.includes(url)) {
        const { error: reorderError } = await supabase
          .from('product_media')
          .update({ sort_order: nextOrder })
          .eq('product_id', id)
          .eq('url', url);
        if (reorderError) throw reorderError;
        nextOrder += 1;
      }
    }

    // 3. Add new images
    for (const image of newImages) {
      if (image && image.size > 0) {
        const imageUrl = await saveOptimizedImage(image);
        const { error: insertMediaError } = await supabase
          .from('product_media')
          .insert({ product_id: id, url: imageUrl, sort_order: nextOrder });
        if (insertMediaError) throw insertMediaError;
        nextOrder += 1;
      }
    }

    // 4. Reset image_url (thumbnail) to the first available image
    const { data: firstMedia, error: firstMediaError } = await supabase
      .from('product_media')
      .select('url')
      .eq('product_id', id)
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true })
      .limit(1)
      .maybeSingle();
    if (firstMediaError) throw firstMediaError;
    const { error: updateCoverError } = await supabase
      .from('products')
      .update({ image_url: firstMedia?.url || null })
      .eq('id', id);
    if (updateCoverError) throw updateCoverError;

    return NextResponse.json({ message: 'Prodotto aggiornato!' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = checkAdminAuth(request);
  if (authError) return authError;

  const { id: idStr } = await params;
  const id = parseInt(idStr);

  try {
    const { data: media, error: mediaError } = await supabase
      .from('product_media')
      .select('url')
      .eq('product_id', id);
    if (mediaError) throw mediaError;
    
    for (const m of media || []) {
      if (m.url.startsWith('/uploads/')) {
        try {
          const fullPath = path.join(process.cwd(), 'public', m.url);
          await unlink(fullPath);
        } catch (e) {
          console.error('Error deleting image file:', e);
        }
      }
    }

    const { error: deleteError } = await supabase.from('products').delete().eq('id', id);
    if (deleteError) throw deleteError;

    return NextResponse.json({ message: 'Prodotto eliminato!' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
