import 'server-only';
import { mkdir, writeFile, unlink } from 'fs/promises';
import path from 'path';
import { randomUUID } from 'crypto';
import sharp from 'sharp';
import { supabase } from '@/lib/supabaseAdmin';

const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads');

const BUCKET = process.env.SUPABASE_STORAGE_BUCKET;

function supabaseUrlBase(): string {
  return (process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').replace(/\/$/, '');
}

function storageObjectPathFromPublicUrl(url: string): string | null {
  if (!BUCKET) return null;
  const base = supabaseUrlBase();
  if (!base || !url.startsWith('http')) return null;
  const marker = `/object/public/${BUCKET}/`;
  const i = url.indexOf(marker);
  if (i === -1) return null;
  return decodeURIComponent(url.slice(i + marker.length));
}

/** Removes a file saved either under public/uploads or in Supabase Storage. */
export async function deleteUploadedFile(url: string): Promise<void> {
  if (url.startsWith('/uploads/')) {
    try {
      await unlink(path.join(process.cwd(), 'public', url));
    } catch {
      // Missing file or read-only environment
    }
    return;
  }

  const objectPath = storageObjectPathFromPublicUrl(url);
  if (objectPath && BUCKET) {
    const { error } = await supabase.storage.from(BUCKET).remove([objectPath]);
    if (error) console.error('Supabase storage remove:', error.message);
  }
}

export async function saveOptimizedImage(file: File): Promise<string> {
  const bytes = await file.arrayBuffer();
  const inputBuffer = Buffer.from(bytes);

  const optimizedBuffer = await sharp(inputBuffer)
    .rotate()
    .resize(1600, 1600, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 78, effort: 4 })
    .toBuffer();

  const unique = `${Date.now()}-${randomUUID()}.webp`;

  if (process.env.VERCEL === '1' && !BUCKET) {
    throw new Error(
      'Upload non disponibile: su Vercel serve SUPABASE_STORAGE_BUCKET e un bucket Storage pubblico su Supabase.'
    );
  }

  if (BUCKET) {
    const objectPath = `uploads/${unique}`;
    const { error: uploadError } = await supabase.storage.from(BUCKET).upload(objectPath, optimizedBuffer, {
      contentType: 'image/webp',
      upsert: false,
    });
    if (uploadError) throw uploadError;

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(objectPath);
    return data.publicUrl;
  }

  await mkdir(UPLOADS_DIR, { recursive: true });
  const absolutePath = path.join(UPLOADS_DIR, unique);
  await writeFile(absolutePath, optimizedBuffer);

  return `/uploads/${unique}`;
}
