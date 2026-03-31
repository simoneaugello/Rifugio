import { NextResponse } from 'next/server';
import { dbAll } from '@/lib/db';

export async function GET() {
  try {
    const products = await dbAll('SELECT * FROM products ORDER BY created_at DESC');
    for (const p of products as any[]) {
      const media = await dbAll('SELECT url FROM product_media WHERE product_id = ? ORDER BY sort_order ASC, id ASC', [p.id]);
      p.images = media.map((m: any) => m.url);
    }
    return NextResponse.json(products);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
