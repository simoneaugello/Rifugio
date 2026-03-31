'use client';

import React, { useState } from 'react';
import { faqs } from '@/data/mock';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-typography mb-4 font-serif">Domande Frequenti</h2>
          <p className="text-lg text-slate-typography/60">Tutto quello che c'è da sapere sul rifugio e sulle adozioni.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-stone-100 rounded-2xl overflow-hidden shadow-sm">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-soft-gray transition-colors"
                aria-expanded={openIndex === i}
              >
                <span className="text-lg font-bold text-slate-typography">{faq.question}</span>
                <ChevronDown className={cn('text-primary transition-transform duration-300', openIndex === i && 'rotate-180')} size={20} />
              </button>
              <div
                className={cn(
                  'overflow-hidden transition-all duration-300 ease-in-out',
                  openIndex === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                )}
              >
                <div className="p-6 pt-0 text-slate-typography/70 leading-relaxed border-t border-stone-50 bg-soft-gray/30">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
