'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, Users } from 'lucide-react';

export default function WaysToHelp() {
  return (
    <section className="py-24 bg-soft-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-xl border border-stone-100 relative overflow-hidden">
          {/* Background Decoration */}
          <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-typography mb-6 font-serif leading-tight">
                Ogni aiuto fa la <span className="text-primary tracking-tighter">differenza</span>
              </h2>
              <p className="text-lg text-slate-typography/70 mb-10 leading-relaxed">
                Siamo un'Associazione ODV che non riceve finanziamenti pubblici fissi. Il cibo, le medicine e le cure per i nostri animali dipendono esclusivamente dalla tua generosità.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/aiutarci#donazioni"
                  className="bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
                >
                  <Heart size={20} fill="currentColor" /> Sostienici Ora
                </Link>
                <Link
                  href="/aiutarci#volontariato"
                  className="bg-white border-2 border-primary/20 hover:bg-primary/5 text-primary px-8 py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2"
                >
                  <Users size={20} /> Diventa Volontario
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-soft-gray rounded-3xl p-6 text-center">
                <p className="text-3xl font-extrabold text-primary mb-2">1€</p>
                <p className="text-sm font-bold text-slate-typography/60 uppercase">Al mese con Teaming</p>
              </div>
              <div className="bg-soft-gray rounded-3xl p-6 text-center mt-8">
                <p className="text-3xl font-extrabold text-primary mb-2">5x1000</p>
                <p className="text-sm font-bold text-slate-typography/60 uppercase">Nella tua denuncia</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
