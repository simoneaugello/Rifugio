// Shared admin auth helper for Next.js API routes
import { NextRequest, NextResponse } from 'next/server';

const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'ccdv-admin-token-secure-2026';

export function checkAdminAuth(request: NextRequest): NextResponse | null {
  const auth = request.headers.get('authorization');
  if (auth && auth === `Bearer ${ADMIN_TOKEN}`) return null; // Authorized
  return NextResponse.json({ error: 'Accesso non autorizzato.' }, { status: 403 });
}
