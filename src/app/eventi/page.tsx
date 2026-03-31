'use client';

import React, { useState, useEffect } from 'react';
import { fetchEvents, type Event } from '@/lib/api';
import { CalendarDays, MapPin, Clock, ArrowRight, MessageCircle } from 'lucide-react';
import { format } from 'date-fns';
import { it } from 'date-fns/locale';
import Link from 'next/link';
import { cn } from '@/lib/utils';

function EventCard({ event, isPast }: { event: Event; isPast?: boolean }) {
  const imgSrc = event.cover_image || '/img/placeholder-event.jpg';

  return (
    <div className={cn(
      "group bg-white rounded-[2.5rem] overflow-hidden border border-stone-200 transition-all duration-500 flex flex-col",
      isPast ? "bg-white/60 opacity-80" : "shadow-sm hover:shadow-2xl hover:-translate-y-2"
    )}>
      <div className="relative h-64 overflow-hidden">
        <img
          src={imgSrc}
          alt={event.title}
          className={cn(
            "w-full h-full object-cover transition-transform duration-700",
            !isPast && "group-hover:scale-110"
          )}
        />
        {isPast && (
          <div className="absolute inset-0 bg-stone-100/40 mix-blend-saturation" />
        )}
        <div className="absolute top-4 left-4">
          <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-2xl shadow-lg border border-white/20 flex flex-col items-center min-w-[64px]">
            <span className="text-xl font-black text-primary leading-tight">
              {format(new Date(event.date), 'dd')}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-typography/60 leading-none">
              {format(new Date(event.date), 'MMM', { locale: it })}
            </span>
          </div>
        </div>
        {!isPast && (
          <div className="absolute top-4 right-4 animate-bounce">
            <span className="bg-primary text-white text-[10px] font-black uppercase px-3 py-1.5 rounded-full shadow-lg">
              Presto!
            </span>
          </div>
        )}
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold text-slate-typography mb-4 font-serif leading-tight">
          {event.title}
        </h3>
        
        <div className="space-y-3 mb-8">
          <div className="flex items-center gap-3 text-slate-typography/70 text-sm">
            <Clock size={16} className="text-primary flex-shrink-0" />
            <span className="font-medium">Dalle {event.time || '10:00'}</span>
          </div>
          <div className="flex items-center gap-3 text-slate-typography/70 text-sm">
            <MapPin size={16} className="text-primary flex-shrink-0" />
            <span className="font-medium line-clamp-1">{event.location}</span>
          </div>
        </div>

        <p className="text-slate-typography/60 text-sm leading-relaxed mb-8 line-clamp-3">
          {event.description}
        </p>

        <div className="mt-auto space-y-3">
          {!isPast ? (
            <>
              {event.booking_info && (
                <p className="text-xs font-bold text-primary bg-primary/5 px-4 py-2 rounded-xl text-center">
                  ⚠️ {event.booking_info}
                </p>
              )}
              <Link
                href={`/contatti?tipo=evento&evento=${event.title}`}
                className="w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 shadow-md active:scale-95"
              >
                Invia un Messaggio <ArrowRight size={18} />
              </Link>
            </>
          ) : (
            <button className="w-full bg-stone-100 text-slate-typography/40 py-4 rounded-2xl font-bold cursor-not-allowed">
              Evento Concluso
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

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
      <section className="relative pt-40 pb-24 overflow-hidden bg-white border-b border-stone-100">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full opacity-10 pointer-events-none">
          <div className="absolute right-0 top-20 w-96 h-96 bg-primary rounded-full blur-[100px]" />
          <div className="absolute left-0 bottom-0 w-80 h-80 bg-indigo-200 rounded-full blur-[100px]" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/5 text-primary text-xs font-black uppercase px-4 py-2 rounded-full mb-6 border border-primary/10 tracking-widest">
            I Nostri Appuntamenti
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-slate-typography mb-6 font-serif tracking-tight">
            Eventi & Raccolte Fon<span className="text-primary tracking-tighter">di</span>
          </h1>
          <p className="text-lg text-slate-typography/60 max-w-2xl mx-auto leading-relaxed">
            Organizziamo periodicamente feste, passeggiate e cene solidali per sostenere le spese del rifugio. Vieni a trovarci e passa una giornata in mezzo alla natura!
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-24 space-y-32">
        
        {/* Upcoming Section */}
        <section>
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-3xl font-bold text-slate-typography font-serif">Prossimi Eventi</h2>
            <div className="h-px bg-stone-200 flex-grow" />
            <span className="text-primary font-black text-xs uppercase tracking-tighter bg-white px-4 py-2 rounded-full border border-stone-100 shadow-sm">
              {upcomingEvents.length} Programmati
            </span>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="bg-white rounded-[2.5rem] h-[500px] animate-pulse border border-stone-100" />
              ))}
            </div>
          ) : upcomingEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {upcomingEvents.map(e => (
                <EventCard key={e.id} event={e} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-[3rem] p-16 text-center border border-stone-100 shadow-sm">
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
            <div className="flex items-center gap-4 mb-16">
              <h2 className="text-3xl font-bold text-slate-typography font-serif opacity-50">Dove siamo stati</h2>
              <div className="h-px bg-stone-200 flex-grow opacity-50" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {pastEvents.map(e => (
                <EventCard key={e.id} event={e} isPast />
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
