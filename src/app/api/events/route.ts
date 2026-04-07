import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

interface EventRow {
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
    // Fallback for legacy comma-separated values
  }
  return raw.split(',').map((item) => item.trim()).filter(Boolean);
}

export async function GET() {
  try {
    const { data: rows, error } = await supabase.from('events').select('*').order('date', { ascending: true });
    if (error) throw error;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const events = (rows || [])
      .map(r => ({
        ...r,
        activities: parseActivities(r.activities),
        is_past: new Date(r.date) < today,
      }))
      .sort((a, b) => {
        // Upcoming: ascending (soonest first); Past: descending (most recent first)
        if (!a.is_past && !b.is_past) return new Date(a.date).getTime() - new Date(b.date).getTime();
        if (a.is_past && b.is_past) return new Date(b.date).getTime() - new Date(a.date).getTime();
        return a.is_past ? 1 : -1; // upcoming before past
      });

    return NextResponse.json(events);
  } catch (err) {
    console.error('GET /api/events error:', err);
    return NextResponse.json({ error: 'Errore nel caricamento eventi' }, { status: 500 });
  }
}
