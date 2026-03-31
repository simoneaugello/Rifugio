import { NextRequest, NextResponse } from 'next/server';
import { dbGet, dbRun } from '@/lib/db';
import { checkAdminAuth } from '@/lib/adminAuth';
import fs from 'fs';
import path from 'path';
import { saveOptimizedImage } from '@/lib/imageUpload';

interface ProjectRow {
  id: number;
  cover_image: string | null;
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

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const authError = checkAdminAuth(req);
  if (authError) return authError;

  const { id } = await params;
  const idNum = Number(id);
  if (!Number.isInteger(idNum) || idNum <= 0) {
    return NextResponse.json({ error: 'ID progetto non valido' }, { status: 400 });
  }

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
    const existing_cover = formData.get('existing_cover') as string | null;

    if (!title || !date) {
      return NextResponse.json({ error: 'Titolo e data obbligatori' }, { status: 400 });
    }

    let cover_image: string | null = existing_cover;
    const file = formData.get('cover_image') as File | null;
    if (file && file.size > 0) {
      cover_image = await saveOptimizedImage(file);
    }

    const result = await dbRun(
      `UPDATE projects SET title=?, description=?, date=?, time=?, location=?, activities=?, booking_info=?, booking_phone=?, cover_image=?, is_past=? WHERE id=?`,
      [title, description, date, time, location, JSON.stringify(parseActivities(activitiesRaw)), booking_info, booking_phone, cover_image, is_past, idNum]
    );
    if (result.changes === 0) {
      return NextResponse.json({ error: 'Progetto non trovato' }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('PUT /api/admin/projects/[id] error:', err);
    return NextResponse.json({ error: 'Errore aggiornamento progetto' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const authError = checkAdminAuth(req);
  if (authError) return authError;

  const { id } = await params;
  const idNum = Number(id);
  if (!Number.isInteger(idNum) || idNum <= 0) {
    return NextResponse.json({ error: 'ID progetto non valido' }, { status: 400 });
  }

  try {
    const project = await dbGet<ProjectRow>('SELECT cover_image FROM projects WHERE id=?', [idNum]);
    if (project?.cover_image && project.cover_image.startsWith('/uploads/')) {
      const filePath = path.join(process.cwd(), 'public', project.cover_image);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    const result = await dbRun('DELETE FROM projects WHERE id=?', [idNum]);
    if (result.changes === 0) {
      return NextResponse.json({ error: 'Progetto non trovato' }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('DELETE /api/admin/projects/[id] error:', err);
    return NextResponse.json({ error: 'Errore eliminazione progetto' }, { status: 500 });
  }
}
