'use client';

import React, { useState, useEffect } from 'react';
import { fetchAnimals, type Animal } from '@/lib/api';
import { publicMediaUrl } from '@/lib/mediaUrl';

const calculateAgeLabel = (birthDate?: string | null, fallbackAge?: string): string => {
  if (birthDate) {
    const birth = new Date(birthDate);
    if (!Number.isNaN(birth.getTime())) {
      const now = new Date();
      let years = now.getFullYear() - birth.getFullYear();
      let months = now.getMonth() - birth.getMonth();
      const days = now.getDate() - birth.getDate();
      if (days < 0) months -= 1;
      if (months < 0) {
        years -= 1;
        months += 12;
      }
      if (years <= 0) {
        if (months <= 0) return 'Cucciolo';
        if (months === 1) return '1 mese';
        return `${months} mesi`;
      }
      const yearLabel = years === 1 ? '1 anno' : `${years} anni`;
      if (months <= 0) return yearLabel;
      const monthLabel = months === 1 ? '1 mese' : `${months} mesi`;
      return `${yearLabel} e ${monthLabel}`;
    }
  }
  return fallbackAge || '';
};

function HorseCard({ animal }: { animal: Animal }) {
  const imgSrc = publicMediaUrl(animal.cover_image);

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-md active:scale-[0.98] transition-all duration-300">
      <div className="relative h-64 bg-stone-100 overflow-hidden">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={animal.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-7xl bg-stone-50 text-stone-300 font-serif">E</div>
        )}
        <div className="absolute top-3 right-3">
          <span className="text-xs font-bold bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full">{animal.status}</span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-800 mb-1 font-serif">{animal.name}</h3>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {animal.breed && <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{animal.breed}</span>}
          {(animal.birth_date || animal.age) && (
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
              {calculateAgeLabel(animal.birth_date as string | undefined, animal.age)}
            </span>
          )}
          {animal.sex && <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{animal.sex}</span>}
        </div>
        {animal.health_issues && <p className="text-sm text-gray-500 leading-relaxed">{animal.health_issues}</p>}
      </div>
    </div>
  );
}

export default function ScuderiaPage() {
  const [stableAnimals, setStableAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchAnimals({ group: 'scuderia' });
        setStableAnimals(data);
      } catch {
        // silently fail
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <main className="min-h-screen bg-soft-gray">
      {/* Hero */}
      <section className="bg-slate-800 border-b border-slate-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center py-16 lg:py-24 gap-12 lg:gap-20">

            {/* Left: Text */}
            <div className="lg:w-1/2 z-10 text-center lg:text-left">
              <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">Equini</p>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-white mb-6 font-serif leading-tight">La Scuderia del Maglio</h1>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8">
                cavalli e asini salvati e riabilitati che vivono sereni tra i prati della nostra valle.
              </p>
            </div>

            {/* Right: Image */}
            <div className="lg:w-1/2 w-full z-10">
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/10 rotate-1 hover:rotate-0 transition-transform duration-500 bg-slate-900">
                <img
                  src="/img/scuderia/WhatsApp Image 2026-03-22 at 20.32.04.jpeg"
                  alt="La Scuderia"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>

          </div>
        </div>

        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-primary/20 rounded-full blur-3xl z-0 pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[30rem] h-[30rem] bg-indigo-500/10 rounded-full blur-3xl z-0 pointer-events-none" />
      </section>

      {/* Main Info Blocks */}
      <section className="max-w-6xl mx-auto px-4 py-24 space-y-28">

        {/* Block 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-800 mb-6 font-serif leading-tight">Più di una classica scuderia</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              La scuderia del Maglio non è una classica scuderia, bensì un rifugio per cavalli, asini e animali di grossa taglia che arrivano da maltrattamenti e sequestri. Il nostro centro nasce da una missione d'amore: ogni cavallo e pony che incontrerete ha una storia di riscatto alle spalle. Dopo essere stati salvati, i nostri equidi hanno seguito un attento percorso di recupero e addestramento, trasformandosi in compagni affidabili e generosi. Oggi sono proprio loro i nostri migliori maestri, pronti ad accompagnare in sicurezza cavalieri di ogni livello, dai primi passi in sella fino alle tecniche più avanzate, dimostrando che con la giusta cura ogni cavallo può rivelare un talento straordinario.
            </p>
          </div>
          <div className="relative rounded-[2.5rem] overflow-hidden aspect-square shadow-xl group">
            <img src="/img/scuderia/d4s_6640.jpg" alt="Cavalli rifugio" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          </div>
        </div>

        {/* Block 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 md:order-1 relative rounded-[2.5rem] overflow-hidden aspect-square shadow-xl group">
            <img src="/img/scuderia/Tommaso.jpeg" alt="Lezioni con Tommaso" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 object-top" />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-800 mb-6 font-serif leading-tight">In sella con Tommaso</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
            Per aiutarci a mantenere la scuderia, che oggi comprende una trentina di maestosi animali, è possibile fare lezioni di equitazione.
            </p>
            <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-6 mb-8 shadow-sm">
              <p className="text-emerald-900 leading-relaxed text-lg">
                <strong>Prenota la tua lezione a cavallo!</strong><br />
                I nostri percorsi in natura sono aperti a <strong>tutte le età e livelli di preparazione</strong>. Che tu sia un principiante o un cavaliere esperto, ti guideremo in un'esperienza indimenticabile, nel pieno rispetto dell'animale.
              </p>
            </div>
            <a href="https://wa.me/393703454094" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-primary text-white font-bold px-8 py-4 rounded-2xl hover:bg-primary-hover transition-all active:scale-95 shadow-md">
              Prenota una Lezione &rarr;
            </a>
          </div>
        </div>

        {/* Block 3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-800 mb-6 font-serif leading-tight">Adozioni a Distanza</h2>
            <div className="bg-amber-50 border border-amber-100 rounded-3xl p-8 mb-6">
              <p className="text-gray-700 text-lg leading-relaxed mb-4 font-medium">
                È possibile adottare a distanza un cavallo o un asinello con un piccolo aiuto.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Questo vi darà la possibilità di venire presso il nostro centro e occuparvi del vostro animale adottato spazzolandolo, accudendolo, portandolo a passeggio.
              </p>
            </div>
            <a href="#adozione-distanza" className="inline-block bg-white text-primary border-2 border-primary/20 font-bold px-8 py-4 rounded-2xl hover:bg-primary/5 transition-colors shadow-sm">
              Richiedi Adozione a Distanza
            </a>
          </div>
          <div className="relative rounded-[2.5rem] overflow-hidden aspect-square shadow-xl group">
            <img src="/img/scuderia/d4s_0383.jpg" alt="Adozione a distanza" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          </div>
        </div>

      </section>

      {/* Grid title + lista equini adozione a distanza */}
      <div id="adozione-distanza" className="bg-white border-t border-gray-100 pt-20 scroll-mt-24">
        <section className="max-w-6xl mx-auto px-4 pb-12">
          <h2 className="text-4xl font-extrabold text-center text-slate-800 font-serif mb-4">I Nostri Ospiti</h2>
          <p className="text-center text-gray-500 max-w-2xl mx-auto text-lg">Gli equini attualmente presenti in struttura e disponibili per adozione a distanza</p>
        </section>

        {/* Animals Grid */}
        <section className="max-w-6xl mx-auto px-4 pb-24">
          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="bg-gray-50 rounded-3xl border border-gray-100 overflow-hidden animate-pulse">
                  <div className="h-64 bg-gray-200" />
                  <div className="p-6 space-y-3">
                    <div className="h-6 bg-gray-200 rounded w-1/2" />
                    <div className="h-4 bg-gray-200 rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          )}
          {!loading && stableAnimals.length === 0 && (
            <div className="text-center py-24 bg-gray-50 rounded-3xl border border-gray-100">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300 font-serif text-4xl italic shadow-sm">E</div>
              <p className="text-2xl font-bold text-slate-800 mb-2">Non ci sono equini online</p>
              <p className="text-gray-500">Passa di nuovo presto o contattaci per maggiori dettagli.</p>
            </div>
          )}
          {!loading && stableAnimals.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {stableAnimals.map(h => <HorseCard key={h.id} animal={h} />)}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
