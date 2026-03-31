'use client';

import React from 'react';
import { pillars } from '@/data/mock';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function PillarsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-slate-typography mb-4 font-serif">Il Nostro Impegno Quotidiano</h2>
          <p className="text-lg text-slate-typography/60">
            Siamo un rifugio che vive di volontariato e passione. Ecco i tre pilastri su cui si fonda la nostra missione.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, i) => (
            <div key={i} className="bg-soft-gray rounded-[2rem] p-10 border border-stone-100 hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary mb-8 shadow-sm group-hover:scale-110 transition-transform">
                <pillar.icon size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-typography mb-4 font-serif">{pillar.title}</h3>
              <p className="text-slate-typography/70 mb-8 leading-relaxed">
                {pillar.description}
              </p>
              <Link
                href={pillar.href}
                className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all"
              >
                {pillar.cta} <ArrowRight size={18} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
