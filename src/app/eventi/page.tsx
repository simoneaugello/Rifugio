'use client';

import React, { useState, useEffect } from 'react';
import { fetchEvents, type Event } from '@/lib/api';
import { CalendarDays, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import EventCard from '@/components/events/EventCard';

export default function EventiPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchEvents();
        setEvents(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const upcomingEvents = events.filter(e => !e.is_past).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const pastEvents = events.filter(e => e.is_past).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <main className="min-h-screen bg-soft-gray">
      {/* Hero Section */}
      <section className="relative pt-24 pb-10 overflow-hidden bg-white border-b border-stone-100">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full opacity-10 pointer-events-none">
          <div className="absolute right-0 top-20 w-96 h-96 bg-primary rounded-full blur-[100px]" />
          <div className="absolute left-0 bottom-0 w-80 h-80 bg-indigo-200 rounded-full blur-[100px]" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/5 text-primary text-[10px] font-black uppercase px-4 py-1.5 rounded-full mb-4 border border-primary/10 tracking-[0.2em]">
            I Nostri Appuntamenti
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-typography mb-3 font-serif tracking-tight">
            Eventi & Raccolte Fon<span className="text-primary tracking-tighter">di</span>
          </h1>
          <p className="text-base text-slate-typography/60 max-w-2xl mx-auto leading-relaxed">
            Organizziamo periodicamente feste, passeggiate e cene solidali per sostenere le spese del rifugio. Vieni a trovarci e passa una giornata in mezzo alla natura!
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-20 -mt-2">
        
        {/* Upcoming Section */}
        <section>
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-2xl font-bold text-slate-typography font-serif">Prossimi Eventi</h2>
            <div className="h-px bg-stone-200 flex-grow" />
            <span className="text-primary font-black text-xs uppercase tracking-tighter bg-white px-4 py-2 rounded-full border border-stone-100 shadow-sm">
              {upcomingEvents.length} Programmati
            </span>
          </div>

          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="bg-white rounded-3xl h-40 animate-pulse border border-stone-100" />
              ))}
            </div>
          ) : upcomingEvents.length > 0 ? (
            <div className="space-y-6">
              {upcomingEvents.map(e => (
                <EventCard key={e.id} event={e} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-[2rem] p-10 text-center border border-stone-100 shadow-sm">
              <div className="w-20 h-20 bg-soft-gray rounded-full flex items-center justify-center mx-auto mb-6 text-stone-300">
                <CalendarDays size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-typography mb-2 font-serif">Nessun evento programmato</h3>
              <p className="text-slate-typography/60 max-w-md mx-auto">
                Stiamo pianificando i prossimi appuntamenti. Resta sintonizzato sui nostri social o iscriviti alla newsletter per non perderteli!
              </p>
            </div>
          )}
        </section>

        {/* Past Events */}
        {pastEvents.length > 0 && (
          <section>
            <div className="flex items-center gap-4 mb-10">
              <h2 className="text-2xl font-bold text-slate-typography font-serif opacity-50">Dove siamo stati</h2>
              <div className="h-px bg-stone-200 flex-grow opacity-50" />
            </div>

            <div className="space-y-3">
              {pastEvents.map(e => (
                <EventCard key={e.id} event={e} past />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* CTA Footer */}
      <section className="bg-white py-24 border-t border-stone-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-8 text-primary">
            <MessageCircle size={32} />
          </div>
          <h2 className="text-4xl font-bold text-slate-typography mb-6 font-serif">Vuoi organizzare un evento con noi?</h2>
          <p className="text-lg text-slate-typography/60 mb-10 leading-relaxed">
            Se hai un'idea per una collaborazione, un evento aziendale o una festa privata solidale presso il nostro rifugio, non esitare a contattarci!
          </p>
          <Link
            href="/contatti?tipo=proposta-evento"
            className="inline-block bg-primary hover:bg-primary-hover text-white px-12 py-5 rounded-2xl font-bold transition-all shadow-xl shadow-primary/20 hover:scale-105 active:scale-95"
          >
            Contattaci Ora
          </Link>
        </div>
      </section>
    </main>
  );
}
