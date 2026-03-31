'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Info, CheckCircle2 } from 'lucide-react';

const camperData = {
  title: 'Area Sosta Camper',
  description: 'Un parcheggio tranquillo immerso nella natura del nostro rifugio, con servizi basilari. Il contributo richiesto andrà interamente a sostenere le spese per gli animali.',
  price: '15€',
  cta: 'Prenota Stallo',
  features: [
    { name: 'Piazzola', icon: MapPin },
    { name: 'Fondo sterrato', icon: CheckCircle2 }
  ]
};

export default function CamperSection() {
  return (
    <section className="py-24 bg-white overflow-hidden" id="camper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-soft-gray rounded-[2.5rem] overflow-hidden border border-stone-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Visuals */}
            <div className="relative h-[400px] lg:h-auto overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80" 
                alt="Area Camper" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                <a
                  href="https://maps.app.goo.gl/Gc3XfdeuCfyLfgpm6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 mb-2 bg-primary/90 hover:bg-primary px-3 py-1 rounded-full text-sm font-bold w-fit transition-colors"
                >
                  <MapPin size={14} /> 10070 Barbania (TO)
                </a>
                <p className="text-2xl font-bold">Stalli immersi nel verde</p>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 md:p-16 flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 text-primary font-bold uppercase tracking-widest text-sm mb-6">
                  <span className="w-8 h-[2px] bg-primary"></span>
                  Servizi per Viaggiatori
                </div>
                <h2 className="text-4xl font-bold text-slate-typography mb-6 leading-tight font-serif">
                  {camperData.title}
                </h2>
                <p className="text-lg text-slate-typography/70 mb-10 leading-relaxed">
                  {camperData.description}
                </p>

                <div className="grid grid-cols-2 gap-6 mb-12">
                  {camperData.features.map((feature) => (
                    <div key={feature.name} className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-primary shadow-sm">
                        <feature.icon size={20} />
                      </div>
                      <span className="font-bold text-slate-typography text-sm">{feature.name}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-white rounded-2xl border border-stone-100 shadow-sm">
                  <div>
                    <p className="text-sm font-bold opacity-60 uppercase mb-1">Prezzo per notte</p>
                    <p className="text-3xl font-extrabold text-primary">{camperData.price}</p>
                  </div>
                  <div className="h-10 w-[1px] bg-slate-100 hidden sm:block" />
                  <button className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-md active:scale-95 flex-1">
                    {camperData.cta}
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
