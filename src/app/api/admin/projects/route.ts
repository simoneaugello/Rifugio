import { NextRequest, NextResponse } from 'next/server';
import { checkAdminAuth } from '@/lib/adminAuth';
import { saveOptimizedImage } from '@/lib/imageUpload';
import { supabase } from '@/lib/supabaseAdmin';

interface ProjectRow {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  activities: string;
  booking_info: string;
  booking_phone: string;
  cover_image: string;
  is_past: number;
  created_at: string;
}

function parseActivities(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.map((item) => String(item).trim()).filter(Boolean);
  } catch {
    // fallback for legacy comma-separated values
  }
  return raw.split(',').map((item) => item.trim()).filter(Boolean);
}

export async function GET(req: NextRequest) {
  const authError = checkAdminAuth(req);
  if (authError) return authError;

  try {
    const { data: rows, error } = await supabase.from('projects').select('*').order('date', { ascending: true });
    if (error) throw error;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const projects = (rows || [])
      .map((r) => ({
        ...r,
        activities: parseActivities(r.activities),
        is_past: new Date(r.date) < today,
      }))
      .sort((a, b) => {
        if (!a.is_past && !b.is_past) return new Date(a.date).getTime() - new Date(b.date).getTime();
        if (a.is_past && b.is_past) return new Date(b.date).getTime() - new Date(a.date).getTime();
        return a.is_past ? 1 : -1;
      });

    return NextResponse.json(projects);
  } catch (err) {
    console.error('GET /api/admin/projects error:', err);
    return NextResponse.json({ error: 'Errore' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const authError = checkAdminAuth(req);
  if (authError) return authError;

  try {
    const formData = await req.formData();
    const title = (formData.get('title') as string) || '';
    const description = (formData.get('description') as string) || null;
    const date = (formData.get('date') as string) || '';
    const time = (formData.get('time') as string) || null;
    const location = (formData.get('location') as string) || null;
    const activitiesRaw = (formData.get('activities') as string) || '';
    const booking_info = (formData.get('booking_info') as string) || null;
    const booking_phone = (formData.get('booking_phone') as string) || null;
    const is_past = formData.get('is_past') === 'true' ? 1 : 0;

    if (!title || !date) {
      return NextResponse.json({ error: 'Titolo e data obbligatori' }, { status: 400 });
    }

    let cover_image: string | null = null;
    const file = formData.get('cover_image') as File | null;
    if (file && file.size > 0) {
      cover_image = await saveOptimizedImage(file);
    }

    const { data: inserted, error: insertError } = await supabase
      .from('projects')
      .insert({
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
      })
      .select('id')
      .single();
    if (insertError) throw insertError;
    return NextResponse.json({ id: inserted.id }, { status: 201 });
  } catch (err) {
    console.error('POST /api/admin/projects error:', err);
    return NextResponse.json({ error: 'Errore creazione progetto' }, { status: 500 });
  }
}
