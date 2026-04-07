import { NextRequest, NextResponse } from 'next/server';
import { checkAdminAuth } from '@/lib/adminAuth';
import fs from 'fs';
import path from 'path';
import { saveOptimizedImage } from '@/lib/imageUpload';
import { supabase } from '@/lib/supabaseAdmin';

interface EventRow { id: number; cover_image: string | null; }

function parseActivities(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.map((item) => String(item).trim()).filter(Boolean);
  } catch {
    // Fallback for legacy comma-separated values
  }
  return raw.split(',').map((item) => item.trim()).filter(Boolean);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const authError = checkAdminAuth(req);
  if (authError) return authError;
  const { id } = await params;
  const idNum = Number(id);
  if (!Number.isInteger(idNum) || idNum <= 0) {
    return NextResponse.json({ error: 'ID evento non valido' }, { status: 400 });
  }

  try {
    const formData = await req.formData();
    const title = formData.get('title') as string;
    const description = formData.get('description') as string || null;
    const date = formData.get('date') as string;
    const time = formData.get('time') as string || null;
    const location = formData.get('location') as string || null;
    const activitiesRaw = (formData.get('activities') as string) || '';
    const booking_info = formData.get('booking_info') as string || null;
    const booking_phone = formData.get('booking_phone') as string || null;
    const is_past = formData.get('is_past') === 'true' ? 1 : 0;
    const existing_cover = formData.get('existing_cover') as string | null;

    // Handle new image upload
    let cover_image: string | null = existing_cover;
    const file = formData.get('cover_image') as File | null;
    if (file && file.size > 0) {
      cover_image = await saveOptimizedImage(file);
    }

    const { error: updateError, count } = await supabase
      .from('events')
      .update({
        title,
        description,
        date,
        time,
        location,
        activities: JSON.stringify(parseActivities(activitiesRaw)),
        booking_info,
        booking_phone,
        cover_image,
        is_past,
      }, { count: 'exact' })
      .eq('id', idNum);
    if (updateError) throw updateError;
    if (!count) {
      return NextResponse.json({ error: 'Evento non trovato' }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('PUT /api/admin/events/[id] error:', err);
    return NextResponse.json({ error: 'Errore aggiornamento evento' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const authError = checkAdminAuth(req);
  if (authError) return authError;
  const { id } = await params;
  const idNum = Number(id);
  if (!Number.isInteger(idNum) || idNum <= 0) {
    return NextResponse.json({ error: 'ID evento non valido' }, { status: 400 });
  }

  try {
    const { data: event, error: eventError } = await supabase
      .from('events')
      .select('cover_image')
      .eq('id', idNum)
      .maybeSingle();
    if (eventError) throw eventError;
    if (event?.cover_image && event.cover_image.startsWith('/uploads/')) {
      const filePath = path.join(process.cwd(), 'public', event.cover_image);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    const { error: deleteError, count } = await supabase
      .from('events')
      .delete({ count: 'exact' })
      .eq('id', idNum);
    if (deleteError) throw deleteError;
    if (!count) {
      return NextResponse.json({ error: 'Evento non trovato' }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('DELETE /api/admin/events/[id] error:', err);
    return NextResponse.json({ error: 'Errore eliminazione evento' }, { status: 500 });
  }
}
