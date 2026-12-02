import 'server-only';
import { mkdir, writeFile, unlink } from 'fs/promises';
import path from 'path';
import { randomUUID } from 'crypto';
import sharp from 'sharp';
import { supabase } from '@/lib/supabaseAdmin';

const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads');

/**
 * Bucket name must be read at runtime with dynamic keys so Next.js does not
 * inline `undefined` from the build machine when SUPABASE_STORAGE_BUCKET was
 * missing during `next build` (common on Vercel if the var was added later).
 */
function getStorageBucket(): string | undefined {
  const raw =
    process.env['SUPABASE_STORAGE_BUCKET'] ??
    process.env['NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET'];
  const trimmed = typeof raw === 'string' ? raw.trim() : '';
  return trimmed || undefined;
}

function isVercelRuntime(): boolean {
  return process.env['VERCEL'] === '1';
}

function supabaseUrlBase(): string {
  return (process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').replace(/\/$/, '');
}

function storageObjectPathFromPublicUrl(url: string): string | null {
  const bucket = getStorageBucket();
  if (!bucket) return null;
  const base = supabaseUrlBase();
  if (!base || !url.startsWith('http')) return null;
  const marker = `/object/public/${bucket}/`;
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

  const bucket = getStorageBucket();
  const objectPath = storageObjectPathFromPublicUrl(url);
  if (objectPath && bucket) {
    const { error } = await supabase.storage.from(bucket).remove([objectPath]);
    if (error) console.error('Supabase storage remove:', error.message);
  }
}

const MAX_WIDTH = 1200;
const TARGET_BYTES = 150 * 1024;
const MIN_WEBP_QUALITY = 35;

/** WebP, max width 1200px, aiming at about 150 KB. */
async function compressToWebp(inputBuffer: Buffer): Promise<Buffer> {
  const resized = await sharp(inputBuffer)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true, fit: 'inside' })
    .toBuffer();

  let quality = 72;
  let output = await sharp(resized).webp({ quality, effort: 4 }).toBuffer();

  while (output.length > TARGET_BYTES && quality > MIN_WEBP_QUALITY) {
    quality -= 6;
    output = await sharp(resized).webp({ quality, effort: 4 }).toBuffer();
  }

  return output;
}

export async function saveOptimizedImage(file: File): Promise<string> {
  const bytes = await file.arrayBuffer();
  const inputBuffer = Buffer.from(bytes);
  const optimizedBuffer = await compressToWebp(inputBuffer);

  const unique = `${Date.now()}-${randomUUID()}.webp`;

  const bucket = getStorageBucket();

  if (isVercelRuntime() && !bucket) {
    throw new Error(
      'Upload non disponibile: imposta SUPABASE_STORAGE_BUCKET (o NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET) su Vercel e rideploy.'
    );
  }

  if (bucket) {
    const objectPath = `uploads/${unique}`;
    const { error: uploadError } = await supabase.storage.from(bucket).upload(objectPath, optimizedBuffer, {
      contentType: 'image/webp',
      cacheControl: '31536000',
      upsert: false,
    });
    if (uploadError) throw uploadError;

    const { data } = supabase.storage.from(bucket).getPublicUrl(objectPath);
    return data.publicUrl;
  }

  await mkdir(UPLOADS_DIR, { recursive: true });
  const absolutePath = path.join(UPLOADS_DIR, unique);
  await writeFile(absolutePath, optimizedBuffer);

  return `/uploads/${unique}`;
}
