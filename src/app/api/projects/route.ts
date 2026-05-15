import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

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

export async function GET() {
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
    console.error('GET /api/projects error:', err);
    return NextResponse.json({ error: 'Errore nel caricamento progetti' }, { status: 500 });
  }
}
