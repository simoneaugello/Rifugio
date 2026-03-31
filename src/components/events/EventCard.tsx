import React from 'react';
import { CalendarDays, Clock, MapPin, Phone } from 'lucide-react';
import type { Event } from '@/lib/api';

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function EventCard({ event, past = false, onClick }: { event: Event; past?: boolean; onClick?: () => void }) {
  const imgSrc = event.cover_image
    ? (event.cover_image.startsWith('/') ? event.cover_image : `/${event.cover_image}`)
    : null;

  /* ─── PAST: compact horizontal row ─── */
  if (past) {
    return (
      <div
        onClick={onClick}
        className={`bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm flex items-center gap-5 px-6 py-4 opacity-70 hover:opacity-100 transition-all ${
          onClick ? 'cursor-pointer hover:ring-2 hover:ring-primary/30 hover:shadow-md' : ''
        }`}
      >
        {imgSrc ? (
          <div className="w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden">
            <img src={imgSrc} alt={event.title} className="w-full h-full object-cover grayscale" />
          </div>
        ) : (
          <div className="w-20 h-20 flex-shrink-0 rounded-xl bg-gray-100 flex items-center justify-center text-gray-300 text-2xl">📅</div>
        )}
        <div className="flex-grow min-w-0">
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-1">
            <CalendarDays size={12} />
            <span>{formatDate(event.date)}</span>
          </div>
          <h3 className="text-base font-bold text-slate-600 font-serif truncate">{event.title}</h3>
          {event.location && (
            <div className="flex items-center gap-1 mt-1 text-gray-400 text-xs">
              <MapPin size={11} />
              <span className="truncate">{event.location}</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* ─── UPCOMING: full-width horizontal card ─── */
  return (
    <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col md:flex-row">

      {/* Left — Image */}
      <div className="relative md:w-80 lg:w-96 flex-shrink-0 h-60 md:h-auto bg-soft-gray overflow-hidden">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-200 text-6xl font-serif">📅</div>
        )}
        {/* Date badge over image */}
        <div className="absolute top-4 left-4 bg-primary text-white rounded-2xl px-3 py-2 shadow-md">
          <div className="flex items-center gap-1.5 text-sm font-bold">
            <CalendarDays size={14} />
            <span>{formatDate(event.date)}</span>
          </div>
          {event.time && (
            <div className="flex items-center gap-1.5 text-xs text-white/80 mt-0.5">
              <Clock size={12} />
              <span>{event.time}</span>
            </div>
          )}
        </div>
      </div>

      {/* Right — Info */}
      <div className="flex-grow p-6 md:p-8 flex flex-col justify-between">
        <div>
          <h3 className="text-2xl font-extrabold text-slate-800 font-serif mb-3">{event.title}</h3>

          {event.description && (
            <p className="text-gray-600 text-sm leading-relaxed mb-4 whitespace-pre-line">{event.description}</p>
          )}

          {event.activities && event.activities.length > 0 && (
            <ul className="mb-5 space-y-1.5">
              {event.activities.map((act, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                  {act}
                </li>
              ))}
            </ul>
          )}

          {event.location && (
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
              <MapPin size={15} className="text-primary flex-shrink-0" />
              <span>{event.location}</span>
            </div>
          )}
        </div>

        <div className="space-y-3">
          {(event.booking_info || event.booking_phone) && (
            <div className="bg-soft-gray rounded-2xl p-4 border border-gray-100">
              {event.booking_info && (
                <p className="text-sm text-slate-700 font-medium mb-1">{event.booking_info}</p>
              )}
              {event.booking_phone && (
                <div className="flex items-center gap-2 text-sm text-primary font-bold">
                  <Phone size={14} />
                  <a href={`tel:${event.booking_phone.replace(/\s/g, '')}`} className="hover:underline">
                    {event.booking_phone}
                  </a>
                </div>
              )}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="tel:+393703454094"
              className="inline-flex items-center justify-center gap-2 bg-primary text-white font-bold px-6 py-3 rounded-2xl hover:bg-primary-hover transition-all shadow-sm active:scale-95 text-sm flex-1"
            >
              <Phone size={16} /> Chiama
            </a>
            <a
              href="https://wa.me/393703454094"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3 rounded-2xl hover:bg-[#20BE5A] transition-all shadow-sm active:scale-95 text-sm flex-1"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
