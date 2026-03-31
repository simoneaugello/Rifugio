import { NextRequest, NextResponse } from 'next/server';
import { dbRun } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nome, email, telefono, messaggio, tipo } = body;

    if (!nome || !email || !messaggio) {
      return NextResponse.json({ error: 'Nome, email e messaggio sono obbligatori.' }, { status: 400 });
    }

    const result = await dbRun(
      `INSERT INTO contact_requests (nome, email, telefono, messaggio, tipo) VALUES (?, ?, ?, ?, ?)`,
      [nome, email, telefono || '', messaggio, tipo || 'info']
    );

    return NextResponse.json({ message: 'Messaggio inviato con successo!', id: result.lastID });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
