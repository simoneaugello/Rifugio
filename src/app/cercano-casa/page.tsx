'use client';

import React, { useState, useEffect } from 'react';
import { fetchAnimals, type Animal } from '@/lib/api';
import { Search, Filter, Dog, Cat, Star, X } from 'lucide-react';
import { useSearchParams, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

function AnimalCard({ animal }: { animal: Animal }) {
  const imgSrc = animal.cover_image
    ? (animal.cover_image.startsWith('/img') || animal.cover_image.startsWith('/uploads') ? animal.cover_image : `http://localhost:3001/${animal.cover_image}`)
    : null;

  return (
    <div className="group bg-white rounded-[2.5rem] overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full">
      <div className="relative h-72 overflow-hidden bg-stone-100">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={animal.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-stone-300">
            {animal.species === 'Cane' ? <Dog size={64} /> : animal.species === 'Gatto' ? <Cat size={64} /> : <Star size={64} />}
          </div>
        )}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <span className="bg-white/90 backdrop-blur-sm text-slate-typography px-4 py-1.5 rounded-full text-xs font-bold shadow-sm border border-white/20">
            {animal.status}
          </span>
        </div>
      </div>
      
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-bold text-slate-typography font-serif">{animal.name}</h3>
          <span className="text-primary font-bold text-sm bg-primary/5 px-3 py-1 rounded-lg">
            {animal.age}
          </span>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-6">
          <span className="text-[12px] bg-soft-gray text-slate-typography/60 px-3 py-1 rounded-full font-bold uppercase transition-colors group-hover:bg-primary/10 group-hover:text-primary">
            {animal.breed || animal.species}
          </span>
          <span className="text-[12px] bg-soft-gray text-slate-typography/60 px-3 py-1 rounded-full font-bold uppercase">
            {animal.sex}
          </span>
          {animal.size && (
            <span className="text-[12px] bg-soft-gray text-slate-typography/60 px-3 py-1 rounded-full font-bold uppercase">
              Taglia {animal.size}
            </span>
          )}
        </div>
        
        <p className="text-slate-typography/60 text-sm mb-8 line-clamp-2 leading-relaxed flex-grow italic">
          {animal.health_issues || "In attesa di conoscere la sua storia..."}
        </p>
        
        <Link
          href={`/contatti?tipo=adozione&animale=${animal.name}`}
          className="w-full bg-soft-gray hover:bg-primary hover:text-white text-slate-typography py-4 rounded-2xl font-bold transition-all text-center active:scale-95 border border-stone-100"
        >
          Chiedi Informazioni
        </Link>
      </div>
    </div>
  );
}

import Link from 'next/link';
import { Suspense } from 'react';

function CercanoCasaContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialSpecies = searchParams.get('species') || '';
  
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [species, setSpecies] = useState(initialSpecies);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const data = await fetchAnimals({ species: species || undefined });
        setAnimals(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [species]);

  const filteredAnimals = animals.filter(a => 
    a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (a.breed && a.breed.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const clearFilters = () => {
    setSpecies('');
    setSearchTerm('');
    router.push('/cercano-casa');
  };

  return (
    <>
      {/* Header / Filters Section */}
      <section className="bg-white border-b border-stone-100 pt-32 pb-16 sticky top-0 z-30 transition-all shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-10">
            <div>
              <h1 className="text-4xl font-bold text-slate-typography font-serif mb-2">Cercano Casa</h1>
              <p className="text-slate-typography/60">Tutti i nostri ospiti in attesa di una nuova famiglia.</p>
            </div>
            
            <div className="relative group max-w-md w-full">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-typography/40 group-focus-within:text-primary transition-colors" size={20} />
              <input
                type="text"
                placeholder="Cerca per nome o razza..."
                className="w-full bg-soft-gray border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl py-4 pl-14 pr-6 outline-none transition-all font-medium text-slate-typography shadow-inner"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex bg-soft-gray p-1.5 rounded-2xl border border-stone-100">
              {[
                { id: '', label: 'Tutti', icon: Star },
                { id: 'Cane', label: 'Cani', icon: Dog },
                { id: 'Gatto', label: 'Gatti', icon: Cat },
                { id: 'Cavallo', label: 'Equini', icon: Star },
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setSpecies(opt.id)}
                  className={cn(
                    'flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all active:scale-95',
                    species === opt.id 
                      ? 'bg-white text-primary shadow-sm' 
                      : 'text-slate-typography/50 hover:text-slate-typography'
                  )}
                >
                  <opt.icon size={16} />
                  {opt.label}
                </button>
              ))}
            </div>

            {(species || searchTerm) && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-2 text-slate-typography/40 hover:text-primary text-sm font-bold px-4 py-2 hover:bg-primary/5 rounded-xl transition-all"
              >
                <X size={16} /> Reset
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-[2.5rem] h-[500px] animate-pulse border border-stone-100" />
            ))}
          </div>
        ) : filteredAnimals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredAnimals.map(animal => (
              <AnimalCard key={animal.id} animal={animal} />
            ))}
          </div>
        ) : (
          <div className="text-center py-40">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm border border-stone-100 text-stone-300">
              <Search size={40} />
            </div>
            <h2 className="text-3xl font-bold text-slate-typography mb-4 font-serif">Nessun risultato trovato</h2>
            <p className="text-slate-typography/60 mb-10 max-w-md mx-auto leading-relaxed">
              Prova a cambiare i filtri o la parola chiave di ricerca per trovare i nostri piccoli amici.
            </p>
            <button
              onClick={clearFilters}
              className="bg-primary text-white px-10 py-4 rounded-2xl font-bold shadow-md hover:bg-primary-hover active:scale-95 transition-all outline-none"
            >
              Mostra Tutti gli Animali
            </button>
          </div>
        )}
      </section>
    </>
  );
}

export default function CercanoCasaPage() {
  return (
    <main className="min-h-screen bg-soft-gray pb-24">
      <Suspense fallback={
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
        </div>
      }>
        <CercanoCasaContent />
      </Suspense>
    </main>
  );
}
