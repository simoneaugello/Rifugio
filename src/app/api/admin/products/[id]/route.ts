import { NextRequest, NextResponse } from 'next/server';
import { dbRun, dbGet, dbAll } from '@/lib/db';
import { checkAdminAuth } from '@/lib/adminAuth';
import { writeFile, unlink } from 'fs/promises';
import path from 'path';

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
    await dbRun(
      'UPDATE products SET name = ?, price = ?, description = ? WHERE id = ?',
      [name, price, description, id]
    );

    // 2. Remove specified images
    for (const url of removedImages) {
      if (url.startsWith('/uploads/')) {
        try {
          await unlink(path.join(process.cwd(), 'public', url));
        } catch (e) {
          console.error('Error deleting image file:', e);
        }
      }
      await dbRun('DELETE FROM product_media WHERE product_id = ? AND url = ?', [id, url]);
    }

    let nextOrder = 0;
    for (const url of orderedExistingImages) {
      if (!removedImages.includes(url)) {
        await dbRun('UPDATE product_media SET sort_order = ? WHERE product_id = ? AND url = ?', [nextOrder, id, url]);
        nextOrder += 1;
      }
    }

    // 3. Add new images
    for (const image of newImages) {
      if (image && image.size > 0) {
        const bytes = await image.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const safeName = `${Date.now()}-${image.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
        const uploadPath = path.join(process.cwd(), 'public', 'uploads', safeName);
        await writeFile(uploadPath, buffer);
        const imageUrl = `/uploads/${safeName}`;
        await dbRun('INSERT INTO product_media (product_id, url, sort_order) VALUES (?, ?, ?)', [id, imageUrl, nextOrder]);
        nextOrder += 1;
      }
    }

    // 4. Reset image_url (thumbnail) to the first available image
    const firstMedia = await dbGet('SELECT url FROM product_media WHERE product_id = ? ORDER BY sort_order ASC, id ASC LIMIT 1', [id]);
    await dbRun('UPDATE products SET image_url = ? WHERE id = ?', [(firstMedia as any)?.url || null, id]);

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
    const media = await dbAll('SELECT url FROM product_media WHERE product_id = ?', [id]);
    
    for (const m of media as any[]) {
      if (m.url.startsWith('/uploads/')) {
        try {
          const fullPath = path.join(process.cwd(), 'public', m.url);
          await unlink(fullPath);
        } catch (e) {
          console.error('Error deleting image file:', e);
        }
      }
    }

    await dbRun('DELETE FROM products WHERE id = ?', [id]);

    return NextResponse.json({ message: 'Prodotto eliminato!' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
