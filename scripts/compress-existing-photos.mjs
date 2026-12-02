/**
 * One-shot: recompress images already stored in the Supabase bucket.
 *
 * Bucket: site-uploads (SUPABASE_STORAGE_BUCKET)
 * Animal photo URLs stay valid because the object path does not change:
 *   public.animals.cover_image
 *   public.media.url
 * The same bucket also holds:
 *   public.products.image_url, public.product_media.url
 *   public.events.cover_image, public.projects.cover_image
 *
 * Run from the project root: node scripts/compress-existing-photos.mjs
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createClient } from '@supabase/supabase-js';
import sharp from 'sharp';

const THRESHOLD_BYTES = 150 * 1024;
const WIDTHS = [1200, 960, 800];
const QUALITIES = [72, 66, 60, 54];
const PAGE_SIZE = 100;

function loadEnvLocal() {
  const envPath = resolve(process.cwd(), '.env.local');
  let text;
  try {
    text = readFileSync(envPath, 'utf8');
  } catch {
    console.error(`Impossibile leggere ${envPath}. Esegui lo script dalla root del progetto.`);
    process.exit(1);
  }

  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[key] == null || process.env[key] === '') {
      process.env[key] = value;
    }
  }
}

function formatBytes(bytes) {
  const kb = bytes / 1024;
  if (kb >= 1024) return `${(kb / 1024).toFixed(2)} MB`;
  return `${kb.toFixed(1)} KB`;
}

function extensionOf(name) {
  const dot = name.lastIndexOf('.');
  return dot === -1 ? '' : name.slice(dot + 1).toLowerCase();
}

function isImageName(name) {
  return ['jpg', 'jpeg', 'png', 'webp', 'gif', 'avif', 'heic', 'heif'].includes(extensionOf(name));
}

function compressibleFormat(name) {
  const ext = extensionOf(name);
  if (ext === 'jpg' || ext === 'jpeg') return 'jpeg';
  if (ext === 'png') return 'png';
  if (ext === 'webp') return 'webp';
  return null;
}

function contentTypeFor(format) {
  if (format === 'jpeg') return 'image/jpeg';
  if (format === 'webp') return 'image/webp';
  return 'image/png';
}

function isFolder(item) {
  return item.id == null;
}

async function listFolder(supabase, bucket, prefix, seen) {
  if (seen.has(prefix)) return [];
  seen.add(prefix);

  const files = [];
  let offset = 0;

  for (;;) {
    const { data, error } = await supabase.storage.from(bucket).list(prefix, {
      limit: PAGE_SIZE,
      offset,
      sortBy: { column: 'name', order: 'asc' },
    });
    if (error) throw new Error(`List ${prefix || '/'}: ${error.message}`);

    const batch = data ?? [];
    for (const item of batch) {
      if (!item?.name || item.name === '.emptyFolderPlaceholder') continue;
      const path = prefix ? `${prefix}/${item.name}` : item.name;
      if (isFolder(item)) {
        files.push(...(await listFolder(supabase, bucket, path, seen)));
        continue;
      }
      if (!isImageName(item.name)) continue;
      const rawSize = Number(item.metadata?.size ?? 0);
      files.push({
        path,
        name: item.name,
        size: Number.isFinite(rawSize) ? rawSize : 0,
      });
    }

    if (batch.length < PAGE_SIZE) break;
    offset += batch.length;
  }

  return files;
}

async function encode(input, format, width, quality) {
  let pipeline = sharp(input).rotate().resize({
    width,
    withoutEnlargement: true,
    fit: 'inside',
  });

  if (format === 'jpeg') {
    pipeline = pipeline.jpeg({ quality, mozjpeg: true });
  } else if (format === 'webp') {
    pipeline = pipeline.webp({ quality });
  } else {
    pipeline = pipeline.png({ quality, compressionLevel: 9, palette: true });
  }

  return pipeline.toBuffer();
}

/** Largest width and highest quality that lands at or under 150 KB. Never below 800px. */
async function compressBuffer(input, format) {
  let smallest = null;

  for (const width of WIDTHS) {
    for (const quality of QUALITIES) {
      const output = await encode(input, format, width, quality);
      if (!smallest || output.length < smallest.length) smallest = output;
      if (output.length <= THRESHOLD_BYTES) return output;
    }
  }

  return smallest;
}

async function main() {
  loadEnvLocal();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const bucket = (process.env.SUPABASE_STORAGE_BUCKET || 'site-uploads').trim();

  if (!supabaseUrl || !serviceRoleKey) {
    console.error('Mancano NEXT_PUBLIC_SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY in .env.local');
    process.exit(1);
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  console.log(`Bucket: ${bucket}`);
  console.log('Elenco dei file immagine...');

  const images = await listFolder(supabase, bucket, '', new Set());
  const targets = images.filter((file) => file.size > THRESHOLD_BYTES || file.size === 0);
  const alreadySmall = images.length - targets.length;

  console.log(`Trovate ${images.length} immagini, ${targets.length} da controllare (oltre 150 KB o dimensione sconosciuta).`);

  let compressed = 0;
  let skippedSmall = alreadySmall;
  let skippedFormat = 0;
  let stillOver = 0;
  let failed = 0;
  let savedBytes = 0;

  const total = targets.length;
  for (let i = 0; i < targets.length; i += 1) {
    const file = targets[i];
    const label = `[${i + 1}/${total}] ${file.path}`;

    try {
      const format = compressibleFormat(file.name);
      if (!format) {
        skippedFormat += 1;
        console.log(`${label}: formato non gestito, salto`);
        continue;
      }

      const { data, error: downloadError } = await supabase.storage.from(bucket).download(file.path);
      if (downloadError) throw downloadError;
      if (!data) throw new Error('download vuoto');

      const input = Buffer.from(await data.arrayBuffer());
      const before = input.length;

      if (before <= THRESHOLD_BYTES) {
        skippedSmall += 1;
        console.log(`${label}: ${formatBytes(before)} -> saltata (<= 150 KB)`);
        continue;
      }

      const output = await compressBuffer(input, format);
      const after = output.length;
      const over = after > THRESHOLD_BYTES;

      const { error: uploadError } = await supabase.storage.from(bucket).upload(file.path, output, {
        contentType: contentTypeFor(format),
        upsert: true,
        cacheControl: '31536000',
      });
      if (uploadError) throw uploadError;

      compressed += 1;
      if (over) stillOver += 1;
      savedBytes += before - after;
      console.log(`${label}: ${formatBytes(before)} -> ${formatBytes(after)}${over ? ' (ancora sopra 150 KB)' : ''}`);
    } catch (err) {
      failed += 1;
      const message = err instanceof Error ? err.message : String(err);
      console.error(`${label}: ERRORE ${message}`);
    }
  }

  const savedMb = savedBytes / (1024 * 1024);
  console.log('--- Riepilogo ---');
  console.log(`Immagini nel bucket: ${images.length}`);
  console.log(`Sotto i 150 KB: ${skippedSmall}`);
  console.log(`Formati non gestiti: ${skippedFormat}`);
  console.log(`Compresse: ${compressed}`);
  console.log(`Ancora sopra 150 KB: ${stillOver}`);
  console.log(`Errori: ${failed}`);
  console.log(`MB risparmiati: ${savedMb.toFixed(2)}`);

  if (failed > 0) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
