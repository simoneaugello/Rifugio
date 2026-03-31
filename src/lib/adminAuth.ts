// Shared admin auth helper for Next.js API routes
import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, isValidAdminSession } from './adminSession';

export function checkAdminAuth(request: NextRequest): NextResponse | null {
  const auth = request.headers.get('authorization');
  const bearerToken = auth?.startsWith('Bearer ') ? auth.slice(7) : undefined;
  if (isValidAdminSession(bearerToken)) return null;

  const cookieToken = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (isValidAdminSession(cookieToken)) return null;

  return NextResponse.json({ error: 'Accesso non autorizzato.' }, { status: 403 });
}
