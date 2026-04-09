import { readFile } from 'fs/promises';
import path from 'path';

export async function GET() {
  const logoPath = path.join(process.cwd(), 'public', 'img', 'global', 'logo.png');
  const file = await readFile(logoPath);

  return new Response(file, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
}
