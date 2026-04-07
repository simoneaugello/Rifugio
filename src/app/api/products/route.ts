import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

export async function GET() {
  try {
    const { data: products, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });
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

    const enriched = (products || []).map((p) => ({
      ...p,
      images: mediaByProduct.get(p.id) || [],
    }));
    return NextResponse.json(enriched);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
