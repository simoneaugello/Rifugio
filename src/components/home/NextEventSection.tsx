'use client';

import React, { useEffect, useState } from 'react';
import { fetchEvents, type Event } from '@/lib/api';
import Link from 'next/link';
import { CalendarDays, MapPin, ArrowRight, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { it } from 'date-fns/locale';
import { publicMediaUrl } from '@/lib/mediaUrl';

export default function NextEventSection() {
  const [nextEvent, setNextEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const events = await fetchEvents();
        // Filtrar solo eventos futuros y ordenar por fecha más cercana
        const upcoming = events
          .filter(e => !e.is_past)
          .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        
        if (upcoming.length > 0) {
          setNextEvent(upcoming[0]);
        }
      } catch (err) {
        console.error('Error loading next event:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading || !nextEvent) return null;

  return (
    <section className="py-24 bg-white border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs mb-2">
              <span className="w-6 h-[2px] bg-primary"></span>
              Prossimo Appuntamento
            </div>
            <h2 className="text-4xl font-bold text-slate-typography font-serif">Non Perderti la Nostra Prossima Festa</h2>
          </div>
          <Link href="/eventi" className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all whitespace-nowrap">
            Vedi tutti gli eventi <ArrowRight size={20} />
          </Link>
        </div>

        <div className="relative group bg-soft-gray rounded-[3rem] overflow-hidden border border-stone-200 shadow-xl max-w-5xl mx-auto flex flex-col lg:flex-row">
          <div className="lg:w-1/2 relative h-80 lg:h-auto overflow-hidden">
            <img
              src={publicMediaUrl(nextEvent.cover_image) || '/img/placeholder-event.jpg'}
              alt={nextEvent.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
            <div className="flex gap-4 mb-6">
              <div className="bg-white px-4 py-2 rounded-2xl shadow-sm flex items-center gap-2 text-slate-typography font-bold text-sm">
                <CalendarDays size={18} className="text-primary" />
                {format(new Date(nextEvent.date), 'd MMMM yyyy', { locale: it })}
              </div>
              <div className="bg-white px-4 py-2 rounded-2xl shadow-sm flex items-center gap-2 text-slate-typography font-bold text-sm">
                <Clock size={18} className="text-primary" />
                {nextEvent.time || '10:00'}
              </div>
            </div>

            <h3 className="text-3xl font-bold text-slate-typography mb-4 font-serif">{nextEvent.title}</h3>
            <p className="text-slate-typography/70 mb-8 line-clamp-3 leading-relaxed">
              {nextEvent.description}
            </p>

            <div className="flex items-center gap-2 text-slate-typography/60 mb-10 font-bold">
              <MapPin size={20} className="text-primary" />
              {nextEvent.location}
            </div>

            <Link
              href="/eventi"
              className="bg-primary hover:bg-primary-hover text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-md active:scale-95 text-center"
            >
              Scopri di Più
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
