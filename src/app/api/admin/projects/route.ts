import { NextRequest, NextResponse } from 'next/server';
import { checkAdminAuth } from '@/lib/adminAuth';
import { saveOptimizedImage } from '@/lib/imageUpload';
import { supabase } from '@/lib/supabaseAdmin';

/** Legacy DB column `date` is NOT NULL; value is not shown in the UI. */
const PROJECT_DATE_PLACEHOLDER = '2000-01-01';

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
    const { data: rows, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;

    const projects = (rows || []).map((r) => ({
      ...r,
      activities: parseActivities(r.activities),
    }));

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
    const location = (formData.get('location') as string) || null;
    const activitiesRaw = (formData.get('activities') as string) || '';
    const booking_info = (formData.get('booking_info') as string) || null;
    const booking_phone = (formData.get('booking_phone') as string) || null;

    if (!title) {
      return NextResponse.json({ error: 'Titolo obbligatorio' }, { status: 400 });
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
        date: PROJECT_DATE_PLACEHOLDER,
        time: null,
        location,
        activities: JSON.stringify(parseActivities(activitiesRaw)),
        booking_info,
        booking_phone,
        cover_image,
        is_past: 0,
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
