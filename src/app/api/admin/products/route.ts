import { NextRequest, NextResponse } from 'next/server';
import { checkAdminAuth } from '@/lib/adminAuth';
import { saveOptimizedImage } from '@/lib/imageUpload';
import { supabase } from '@/lib/supabaseAdmin';

export async function GET(request: NextRequest) {
  const authError = checkAdminAuth(request);
  if (authError) return authError;

  try {
    const { data: products, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    const ids = (products || []).map((p) => p.id);
    const { data: mediaRows, error: mediaError } = ids.length
      ? await supabase
          .from('product_media')
          .select('product_id,url')
          .in('product_id', ids)
          .order('sort_order', { ascending: true })
          .order('id', { ascending: true })
      : { data: [], error: null };
    if (mediaError) throw mediaError;

    const mediaByProduct = new Map<number, string[]>();
    (mediaRows || []).forEach((m: { product_id: number; url: string }) => {
      const current = mediaByProduct.get(m.product_id) || [];
      current.push(m.url);
      mediaByProduct.set(m.product_id, current);
    });
    const enriched = (products || []).map((p) => ({ ...p, images: mediaByProduct.get(p.id) || [] }));
    return NextResponse.json(enriched);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const authError = checkAdminAuth(request);
  if (authError) return authError;

  try {
    const formData = await request.formData();
    const name = formData.get('name') as string;
    const price = formData.get('price') as string || '0';
    const description = formData.get('description') as string || '';
    const images = formData.getAll('images') as File[];

    if (!name) {
      return NextResponse.json({ error: 'Il nome è obbligatorio.' }, { status: 400 });
    }

    const { data: inserted, error: insertError } = await supabase
      .from('products')
      .insert({ name, price, description })
      .select('id')
      .single();
    if (insertError) throw insertError;
    const productId = inserted.id;

    const savedImages: string[] = [];
    for (const image of images) {
      if (image && image.size > 0) {
        const imageUrl = await saveOptimizedImage(image);
        savedImages.push(imageUrl);
        const { error: mediaInsertError } = await supabase
          .from('product_media')
          .insert({ product_id: productId, url: imageUrl, sort_order: savedImages.length - 1 });
        if (mediaInsertError) throw mediaInsertError;
      }
    }

    // Set first image as cover_image for backward compatibility/preview
    if (savedImages.length > 0) {
      const { error: updateCoverError } = await supabase
        .from('products')
        .update({ image_url: savedImages[0] })
        .eq('id', productId);
      if (updateCoverError) throw updateCoverError;
    }

    return NextResponse.json({ id: productId, message: 'Prodotto creato con successo!' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
