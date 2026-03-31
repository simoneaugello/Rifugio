import { NextRequest, NextResponse } from 'next/server';

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'vagabondo2026';
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'ccdv-admin-token-secure-2026';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { password } = body;

    if (password === ADMIN_PASSWORD) {
      return NextResponse.json({ token: ADMIN_TOKEN, message: 'Login effettuato con successo!' });
    } else {
      return NextResponse.json({ error: 'Password errata.' }, { status: 401 });
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
