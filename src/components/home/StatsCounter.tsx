'use client';

import React from 'react';
import { stats } from '@/data/mock';

export default function StatsCounter() {
  return (
    <section className="py-16 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-extrabold mb-2">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-sm md:text-base font-bold uppercase tracking-widest opacity-80">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
