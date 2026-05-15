'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { fetchAnimals, type Animal } from '@/lib/api';
import { Search, Dog, Cat, Star, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { useSearchParams, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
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
        const totalMonths = Math.max(0, (now.getFullYear() - birth.getFullYear()) * 12 + (now.getMonth() - birth.getMonth()));
        if (totalMonths <= 1) return 'Cucciolo';
        return `${totalMonths} mesi`;
      }
      if (years === 1) return '1 anno';
      return `${years} anni`;
    }
  }
  return fallbackAge || '';
};

function AnimalCard({ animal }: { animal: Animal }) {
  const [currentImg, setCurrentImg] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const images = animal.cover_image
    ? [animal.cover_image, ...(animal.images || [])]
    : animal.images?.length
      ? animal.images
      : [];

  const normalizedImages = Array.from(
    new Set(
      images
        .filter(Boolean)
        .map((img) => publicMediaUrl(img) ?? img)
    )
  );

  const next = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (normalizedImages.length <= 1) return;
    setCurrentImg((prev) => (prev + 1) % normalizedImages.length);
  };

  const prev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (normalizedImages.length <= 1) return;
    setCurrentImg((prev) => (prev - 1 + normalizedImages.length) % normalizedImages.length);
  };

  const openLightbox = () => {
    if (normalizedImages.length === 0) return;
    setLightboxIndex(currentImg);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const lightboxPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightboxIndex((i) => (i - 1 + normalizedImages.length) % normalizedImages.length);
  };

  const lightboxNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightboxIndex((i) => (i + 1) % normalizedImages.length);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft' && normalizedImages.length > 1) {
        setLightboxIndex((i) => (i - 1 + normalizedImages.length) % normalizedImages.length);
      }
      if (e.key === 'ArrowRight' && normalizedImages.length > 1) {
        setLightboxIndex((i) => (i + 1) % normalizedImages.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxOpen, normalizedImages.length]);

  return (
    <div className="group bg-white rounded-[2.5rem] overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full">
      <div className="relative h-72 overflow-hidden bg-stone-100">
        {normalizedImages.length > 0 ? (
          <button
            type="button"
            onClick={openLightbox}
            className="relative block w-full h-full cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
            aria-label={`Apri foto di ${animal.name} a schermo intero`}
          >
            <img
              src={normalizedImages[currentImg]}
              alt={animal.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 pointer-events-none"
            />
            <span className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-black/50 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 size={12} />
              Ingrandisci
            </span>
          </button>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-stone-300">
            {animal.species === 'Cane' ? <Dog size={64} /> : animal.species === 'Gatto' ? <Cat size={64} /> : <Star size={64} />}
          </div>
        )}
        {normalizedImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-white/85 rounded-full flex items-center justify-center text-slate-typography shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
              aria-label="Foto precedente"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-white/85 rounded-full flex items-center justify-center text-slate-typography shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
              aria-label="Foto successiva"
            >
              <ChevronRight size={18} />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {normalizedImages.map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    'h-1.5 rounded-full transition-all',
                    i === currentImg ? 'w-4 bg-primary' : 'w-1.5 bg-white/80'
                  )}
                />
              ))}
            </div>
          </>
        )}
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-10 pointer-events-none">
          <span className="bg-white/90 backdrop-blur-sm text-slate-typography px-4 py-1.5 rounded-full text-xs font-bold shadow-sm border border-white/20">
            {animal.status}
          </span>
        </div>
      </div>

      {lightboxOpen &&
        normalizedImages.length > 0 &&
        typeof document !== 'undefined' &&
        createPortal(
        <div
          className="fixed inset-0 z-[100] flex flex-col bg-black/95"
          role="dialog"
          aria-modal="true"
          aria-label={`Galleria foto di ${animal.name}`}
          onClick={closeLightbox}
        >
          <div className="flex items-center justify-between px-4 py-3 text-white shrink-0" onClick={(e) => e.stopPropagation()}>
            <p className="font-bold font-serif text-lg truncate pr-4">{animal.name}</p>
            <button
              type="button"
              onClick={closeLightbox}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors shrink-0"
              aria-label="Chiudi"
            >
              <X size={22} />
            </button>
          </div>
          <div className="relative flex-1 flex items-center justify-center min-h-0 px-4 pb-6" onClick={(e) => e.stopPropagation()}>
            <img
              src={normalizedImages[lightboxIndex]}
              alt={`${animal.name} — foto ${lightboxIndex + 1} di ${normalizedImages.length}`}
              className="max-w-full max-h-[calc(100vh-5rem)] w-auto h-auto object-contain"
            />
            {normalizedImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={lightboxPrev}
                  className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
                  aria-label="Foto precedente"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  type="button"
                  onClick={lightboxNext}
                  className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
                  aria-label="Foto successiva"
                >
                  <ChevronRight size={24} />
                </button>
                <p className="absolute bottom-0 left-1/2 -translate-x-1/2 text-white/70 text-sm font-medium">
                  {lightboxIndex + 1} / {normalizedImages.length}
                </p>
              </>
            )}
          </div>
        </div>,
        document.body
      )}
      
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-bold text-slate-typography font-serif">{animal.name}</h3>
          <span className="text-primary font-bold text-sm bg-primary/5 px-3 py-1 rounded-lg">
            {calculateAgeLabel(animal.birth_date as string | undefined, animal.age)}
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
        
        <p className="text-slate-typography/60 text-sm mb-8 line-clamp-2 leading-relaxed flex-grow">
          {animal.health_issues || "Descrizione in aggiornamento..."}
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
  const initialSpeciesParam = searchParams.get('species') || '';
  const initialSpecies = ['Cane', 'Gatto'].includes(initialSpeciesParam) ? initialSpeciesParam : '';
  
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [species, setSpecies] = useState(initialSpecies);
  const [sex, setSex] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const data = await fetchAnimals({ group: 'animali', species: species || undefined });
        setAnimals(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [species]);

  const filteredAnimals = animals.filter((a) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      a.name.toLowerCase().includes(term) ||
      (a.breed && a.breed.toLowerCase().includes(term));

    const normalizedSex = (a.sex || '').toLowerCase();
    const matchesSex =
      !sex ||
      (sex === 'Maschio' && (normalizedSex.includes('maschio') || normalizedSex === 'm')) ||
      (sex === 'Femmina' && (normalizedSex.includes('femmina') || normalizedSex === 'f'));

    return matchesSearch && matchesSex;
  });

  const clearFilters = () => {
    setSpecies('');
    setSex('');
    setSearchTerm('');
    router.push('/cercano-casa');
  };

  return (
    <>
      {/* Header / Filters Section */}
      <section className="bg-white/95 backdrop-blur-sm border-b border-stone-100 pt-20 pb-4 sticky top-0 z-30 transition-all shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-typography font-serif mb-1">Cercano Casa</h1>
              <p className="text-sm text-slate-typography/60">Tutti i nostri ospiti in attesa di una nuova famiglia.</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative group w-full md:w-[320px] lg:w-[360px]">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-typography/40 group-focus-within:text-primary transition-colors" size={18} />
              <input
                type="text"
                placeholder="Cerca per nome o razza..."
                className="w-full h-10 bg-soft-gray border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-xl pl-12 pr-4 outline-none transition-all font-medium text-slate-typography shadow-inner text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex bg-soft-gray p-1 rounded-xl border border-stone-100">
              {[
                { id: '', label: 'Tutti', icon: Star },
                { id: 'Cane', label: 'Cani', icon: Dog },
                { id: 'Gatto', label: 'Gatti', icon: Cat },
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setSpecies(opt.id)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all active:scale-95',
                    species === opt.id 
                      ? 'bg-white text-primary shadow-sm' 
                      : 'text-slate-typography/50 hover:text-slate-typography'
                  )}
                >
                  <opt.icon size={14} />
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex bg-soft-gray p-1 rounded-xl border border-stone-100">
              {[
                { id: '', label: 'Sesso: Tutti' },
                { id: 'Maschio', label: 'Maschi' },
                { id: 'Femmina', label: 'Femmine' },
              ].map((opt) => (
                <button
                  key={opt.id || 'all-sex'}
                  onClick={() => setSex(opt.id)}
                  className={cn(
                    'px-4 py-2 rounded-lg text-xs font-bold transition-all active:scale-95',
                    sex === opt.id
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-slate-typography/50 hover:text-slate-typography'
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {(species || sex || searchTerm) && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-2 text-slate-typography/40 hover:text-primary text-xs font-bold px-3 py-2 hover:bg-primary/5 rounded-xl transition-all"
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
