'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { offerings } from '@/data/mock';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function OfferingsGrid() {
  return (
    <section className="section bg-white py-24">
      <div className="section-inner max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-typography mb-4 font-serif">I Nostri Piccoli Amici</h2>
          <p className="text-xl text-slate-typography/70 max-w-2xl mx-auto">
            Ogni animale ha una storia unica. Scopri chi sta cercando una nuova casa oggi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offerings.map((offering, index) => (
            <motion.div
              key={offering.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-soft-gray p-8 rounded-2xl border border-soft-gray hover:border-primary/20 hover:bg-white hover:shadow-md active:scale-[0.98] transition-all duration-300"
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors shadow-sm">
                <offering.icon size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-typography mb-4 font-serif">{offering.title}</h3>
              <p className="text-slate-typography/80 mb-6 leading-relaxed">
                {offering.description}
              </p>
              <Link 
                href={offering.link} 
                className="inline-flex items-center gap-2 font-bold text-primary group-hover:gap-3 transition-all"
              >
                Scopri di più <ArrowRight size={18} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
