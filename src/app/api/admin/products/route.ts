import { NextRequest, NextResponse } from 'next/server';
import { dbAll, dbRun } from '@/lib/db';
import { checkAdminAuth } from '@/lib/adminAuth';
import { writeFile } from 'fs/promises';
import path from 'path';

export async function GET(request: NextRequest) {
  const authError = checkAdminAuth(request);
  if (authError) return authError;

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

    const result = await dbRun(
      'INSERT INTO products (name, price, description) VALUES (?, ?, ?)',
      [name, price, description]
    );
    const productId = result.lastID;

    const savedImages: string[] = [];
    for (const image of images) {
      if (image && image.size > 0) {
        const bytes = await image.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const safeName = `${Date.now()}-${image.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
        const uploadPath = path.join(process.cwd(), 'public', 'uploads', safeName);
        await writeFile(uploadPath, buffer);
        const imageUrl = `/uploads/${safeName}`;
        savedImages.push(imageUrl);
        await dbRun('INSERT INTO product_media (product_id, url, sort_order) VALUES (?, ?, ?)', [productId, imageUrl, savedImages.length - 1]);
      }
    }

    // Set first image as cover_image for backward compatibility/preview
    if (savedImages.length > 0) {
      await dbRun('UPDATE products SET image_url = ? WHERE id = ?', [savedImages[0], productId]);
    }

    return NextResponse.json({ id: productId, message: 'Prodotto creato con successo!' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
