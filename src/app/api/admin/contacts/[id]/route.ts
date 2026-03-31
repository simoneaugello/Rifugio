import { NextRequest, NextResponse } from 'next/server';
import { dbRun } from '@/lib/db';
import { checkAdminAuth } from '@/lib/adminAuth';

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = checkAdminAuth(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    const idNum = Number(id);
    if (!Number.isInteger(idNum) || idNum <= 0) {
      return NextResponse.json({ error: 'ID messaggio non valido' }, { status: 400 });
    }
    const result = await dbRun(`DELETE FROM contact_requests WHERE id = ?`, [idNum]);
    if (result.changes === 0) {
      return NextResponse.json({ error: 'Messaggio non trovato' }, { status: 404 });
    }
    return NextResponse.json({ message: 'Messaggio eliminato.' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
