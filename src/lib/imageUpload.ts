import { mkdir, writeFile } from 'fs/promises';
import path from 'path';
import { randomUUID } from 'crypto';
import sharp from 'sharp';

const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads');

export async function saveOptimizedImage(file: File): Promise<string> {
  const bytes = await file.arrayBuffer();
  const inputBuffer = Buffer.from(bytes);

  const optimizedBuffer = await sharp(inputBuffer)
    .rotate()
    .resize(1600, 1600, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 78, effort: 4 })
    .toBuffer();

  await mkdir(UPLOADS_DIR, { recursive: true });
  const fileName = `${Date.now()}-${randomUUID()}.webp`;
  const absolutePath = path.join(UPLOADS_DIR, fileName);
  await writeFile(absolutePath, optimizedBuffer);

  return `/uploads/${fileName}`;
}
