'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { heroData } from '@/data/mock';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-800 text-white py-24 sm:py-32 flex flex-col items-center justify-center min-h-[500px]">
      <div className="absolute inset-0 z-0">
        <img
          src="/img/home/panoramica16624.jpg"
          alt="Panoramica Rifugio"
          className="w-full h-full object-cover opacity-60 mix-blend-overlay"
        />
      </div>
      
      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent z-10" />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 lg:gap-16"
        >
          <div className="max-w-2xl text-white text-center md:text-left order-2 md:order-1">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 font-serif">
              {heroData.title}
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/90 mb-10 leading-relaxed font-medium">
              {heroData.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href="/cercano-casa" className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-approach-md font-bold text-lg transition-all shadow-lg hover:shadow-primary/30 active:translate-y-1">
                {heroData.primaryCTA}
              </Link>
              <Link href="/contatti" className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border-2 border-white/30 px-8 py-4 rounded-approach-md font-bold text-lg transition-all active:translate-y-1">
                {heroData.secondaryCTA}
              </Link>
            </div>
          </div>

          <Link href="/" className="shrink-0 order-1 md:order-2 md:self-start">
            <img
              src="/img/global/logo.png"
              alt="Il Vagabondo"
              className="h-36 sm:h-44 md:h-52 lg:h-60 w-auto object-contain drop-shadow-lg object-top"
            />
          </Link>
        </motion.div>
      </div>

      {/* Decorative wave or bottom transition */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-16 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C58.47,105.15,225.12,126.31,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
}
