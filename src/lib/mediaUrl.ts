/**
 * Normalizes stored media URLs for <img src> (Supabase Storage, /uploads/*, /img/*).
 */
export function publicMediaUrl(url: string | null | undefined): string | null {
  if (url == null) return null;
  const u = String(url).trim();
  if (!u) return null;
  if (u.startsWith('http://') || u.startsWith('https://')) return u;
  if (u.startsWith('/')) return u;
  return `/${u}`;
}
