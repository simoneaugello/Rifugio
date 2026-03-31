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
    await dbRun(`DELETE FROM media WHERE id = ?`, [id]);
    return NextResponse.json({ message: 'Media eliminato.' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
