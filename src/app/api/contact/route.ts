import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseAdmin';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nome, email, telefono, messaggio, tipo } = body;

    if (!nome || !email || !messaggio) {
      return NextResponse.json({ error: 'Nome, email e messaggio sono obbligatori.' }, { status: 400 });
    }

    const { data, error } = await supabase
      .from('contact_requests')
      .insert({
        nome,
        email,
        telefono: telefono || '',
        messaggio,
        tipo: tipo || 'info',
      })
      .select('id')
      .single();
    if (error) throw error;

    return NextResponse.json({ message: 'Messaggio inviato con successo!', id: data.id });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
