'use client';

import React, { useEffect, useState } from 'react';
import { fetchProjects, type Project } from '@/lib/api';
import Link from 'next/link';
import { Briefcase, MapPin, ArrowRight, CalendarDays } from 'lucide-react';
import { format } from 'date-fns';
import { it } from 'date-fns/locale';
import { publicMediaUrl } from '@/lib/mediaUrl';

export default function NextProjectSection() {
  const [nextProject, setNextProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const projects = await fetchProjects();
        const active = projects
          .filter((p) => !p.is_past)
          .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        if (active.length > 0) setNextProject(active[0]);
      } catch (err) {
        console.error('Error loading next project:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading || !nextProject) return null;

  return (
    <section className="py-24 bg-soft-gray border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs mb-2">
              <span className="w-6 h-[2px] bg-primary"></span>
              Progetti Sul Territorio
            </div>
            <h2 className="text-4xl font-bold text-slate-typography font-serif">Il Prossimo Progetto in Partenza</h2>
          </div>
          <Link href="/progetti" className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all whitespace-nowrap">
            Vedi tutti i progetti <ArrowRight size={20} />
          </Link>
        </div>

        <div className="relative group bg-white rounded-[3rem] overflow-hidden border border-stone-200 shadow-xl max-w-5xl mx-auto flex flex-col lg:flex-row">
          <div className="lg:w-1/2 relative h-80 lg:h-auto overflow-hidden">
            <img
              src={publicMediaUrl(nextProject.cover_image) || '/img/placeholder-event.jpg'}
              alt={nextProject.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
            <div className="flex gap-4 mb-6">
              <div className="bg-soft-gray px-4 py-2 rounded-2xl shadow-sm flex items-center gap-2 text-slate-typography font-bold text-sm">
                <CalendarDays size={18} className="text-primary" />
                {format(new Date(nextProject.date), 'd MMMM yyyy', { locale: it })}
              </div>
              <div className="bg-soft-gray px-4 py-2 rounded-2xl shadow-sm flex items-center gap-2 text-slate-typography font-bold text-sm">
                <Briefcase size={18} className="text-primary" />
                Progetto Attivo
              </div>
            </div>

            <h3 className="text-3xl font-bold text-slate-typography mb-4 font-serif">{nextProject.title}</h3>
            <p className="text-slate-typography/70 mb-8 line-clamp-3 leading-relaxed">
              {nextProject.description}
            </p>

            {nextProject.location && (
              <div className="flex items-center gap-2 text-slate-typography/60 mb-10 font-bold">
                <MapPin size={20} className="text-primary" />
                {nextProject.location}
              </div>
            )}

            <Link
              href="/progetti"
              className="bg-primary hover:bg-primary-hover text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-md active:scale-95 text-center"
            >
              Scopri il Progetto
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
