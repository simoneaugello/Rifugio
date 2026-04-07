import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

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

export async function GET() {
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
    console.error('GET /api/projects error:', err);
    return NextResponse.json({ error: 'Errore nel caricamento progetti' }, { status: 500 });
  }
}
