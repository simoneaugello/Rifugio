import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, getAdminPassword, getAdminToken } from '@/lib/adminSession';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { password } = body;
    const adminPassword = getAdminPassword();
    const adminToken = getAdminToken();

    if (!adminPassword || !adminToken) {
      return NextResponse.json({ error: 'Configurazione admin non valida.' }, { status: 500 });
    }

    if (password === adminPassword) {
      const response = NextResponse.json({ message: 'Login effettuato con successo!' });
      response.cookies.set(ADMIN_COOKIE_NAME, adminToken, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 60 * 60 * 12,
      });
      return response;
    } else {
      return NextResponse.json({ error: 'Password errata.' }, { status: 401 });
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
