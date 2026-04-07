import { NextRequest, NextResponse } from 'next/server';
import { checkAdminAuth } from '@/lib/adminAuth';
import { supabase } from '@/lib/supabaseAdmin';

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
    const { error, count } = await supabase
      .from('contact_requests')
      .delete({ count: 'exact' })
      .eq('id', idNum);
    if (error) throw error;
    if (!count) {
      return NextResponse.json({ error: 'Messaggio non trovato' }, { status: 404 });
    }
    return NextResponse.json({ message: 'Messaggio eliminato.' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
