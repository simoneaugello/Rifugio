'use client';

import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { fetchAnimals, type Animal, type AnimalGroup } from '@/lib/api';
import { Search, Dog, Cat, Star, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useSearchParams, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { publicMediaUrl } from '@/lib/mediaUrl';

export type AnimalListingVariant = 'casa' | 'distanza';

const VARIANT_CONFIG: Record<
  AnimalListingVariant,
  {
    fetchGroup: AnimalGroup;
    contactTipo: string;
    ctaLabel: string;
    modalBadge: string;
    showSpeciesFilter: boolean;
  }
> = {
  casa: {
    fetchGroup: 'animali',
    contactTipo: 'adozione',
    ctaLabel: "Chiedi informazioni per l'adozione",
    modalBadge: 'Scheda adozione',
    showSpeciesFilter: true,
  },
  distanza: {
    fetchGroup: 'distanza',
    contactTipo: 'adozione-distanza',
    ctaLabel: "Chiedi informazioni per l'adozione a distanza",
    modalBadge: 'Adozione a distanza',
    showSpeciesFilter: false,
  },
};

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

function getNormalizedImages(animal: Animal): string[] {
  const images = animal.cover_image
    ? [animal.cover_image, ...(animal.images || [])]
    : animal.images?.length
      ? animal.images
      : [];
  return Array.from(
    new Set(images.filter(Boolean).map((img) => publicMediaUrl(img) ?? img))
  );
}

function boolLabel(value: boolean | undefined): string {
  return value ? 'Sì' : 'No';
}

function AnimalDetailModal({
  animal,
  onClose,
  contactTipo,
  ctaLabel,
  modalBadge,
}: {
  animal: Animal;
  onClose: () => void;
  contactTipo: string;
  ctaLabel: string;
  modalBadge: string;
}) {
  const [currentImg, setCurrentImg] = useState(0);
  const normalizedImages = getNormalizedImages(animal);
  const ageLabel = calculateAgeLabel(animal.birth_date, animal.age);

  useEffect(() => {
    setCurrentImg(0);
  }, [animal.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (normalizedImages.length > 1 && e.key === 'ArrowLeft') {
        setCurrentImg((i) => (i - 1 + normalizedImages.length) % normalizedImages.length);
      }
      if (normalizedImages.length > 1 && e.key === 'ArrowRight') {
        setCurrentImg((i) => (i + 1) % normalizedImages.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, normalizedImages.length]);

  const infoRows: { label: string; value: string }[] = [
    { label: 'Razza', value: animal.breed || '—' },
    { label: 'Taglia', value: animal.size || '—' },
    { label: 'Età', value: ageLabel || '—' },
    { label: 'Sesso', value: animal.sex || '—' },
    { label: 'Sterilizzato', value: boolLabel(animal.sterilized) },
    { label: 'Libretto sanitario', value: boolLabel(animal.health_booklet) },
    { label: 'Microchip', value: boolLabel(animal.microchip) },
  ];

  if (animal.diet?.trim()) {
    infoRows.push({ label: 'Alimentazione', value: animal.diet.trim() });
  }

  const modal = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-6 bg-black/60 max-lg:items-stretch"
      role="dialog"
      aria-modal="true"
      aria-label={`Scheda di ${animal.name}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl max-h-[92vh] max-lg:h-[100dvh] max-lg:max-h-[100dvh] bg-white rounded-none sm:rounded-[2rem] lg:rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 border border-stone-200 flex items-center justify-center text-slate-typography hover:bg-stone-50 shadow-sm lg:hidden"
          aria-label="Chiudi"
        >
          <X size={20} />
        </button>

        <div className="order-2 lg:order-none lg:w-[44%] flex flex-col min-h-0 max-lg:flex-[2] max-lg:overflow-hidden border-b lg:border-b-0 lg:border-r border-stone-100">
          <div className="flex-1 overflow-y-auto p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 mb-6 pr-10 lg:pr-0">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-2">{modalBadge}</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-typography font-serif">{animal.name}</h2>
              </div>
              {ageLabel && (
                <span className="shrink-0 text-primary font-bold text-sm bg-primary/5 px-3 py-1.5 rounded-xl">
                  {ageLabel}
                </span>
              )}
            </div>

            <dl className="space-y-3 mb-8">
              {infoRows.map(({ label, value }) => (
                <div key={label} className="grid grid-cols-[minmax(0,9rem)_1fr] gap-3 text-sm">
                  <dt className="font-bold text-slate-typography/50 uppercase text-[11px] tracking-wide pt-0.5">{label}</dt>
                  <dd className="text-slate-typography font-medium">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mb-8">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-typography/40 mb-3">Descrizione</h3>
              <p className="text-slate-typography/80 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {animal.health_issues?.trim() || 'Descrizione in aggiornamento...'}
              </p>
            </div>
          </div>

          <div className="shrink-0 p-6 sm:p-8 pt-0 sm:pt-0 border-t border-stone-100 bg-soft-gray/40">
            <Link
              href={`/contatti?tipo=${contactTipo}&animale=${encodeURIComponent(animal.name)}`}
              className="block w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-2xl font-bold transition-all text-center active:scale-95 shadow-sm"
              onClick={(e) => e.stopPropagation()}
            >
              {ctaLabel}
            </Link>
          </div>
        </div>

        <div className="order-1 lg:order-none lg:w-[56%] flex flex-col bg-stone-100 min-h-0 max-lg:flex-[3] lg:max-h-[92vh] overflow-hidden">
          <div className="hidden lg:flex items-center justify-end p-4 pb-0 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center text-slate-typography hover:bg-stone-50 shadow-sm"
              aria-label="Chiudi"
            >
              <X size={20} />
            </button>
          </div>

          <div
            className={cn(
              'relative flex flex-1 min-h-0 items-center justify-center px-4 sm:px-6',
              normalizedImages.length > 1 ? 'pt-3 pb-2' : 'py-6'
            )}
          >
            {normalizedImages.length > 0 ? (
              <>
                <div className="flex h-full w-full min-h-0 items-center justify-center">
                  <img
                    src={normalizedImages[currentImg]}
                    alt={`${animal.name} — foto ${currentImg + 1}`}
                    className="h-full w-full object-contain"
                  />
                </div>
                {normalizedImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setCurrentImg((i) => (i - 1 + normalizedImages.length) % normalizedImages.length)}
                      className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center text-slate-typography hover:bg-white"
                      aria-label="Foto precedente"
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentImg((i) => (i + 1) % normalizedImages.length)}
                      className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center text-slate-typography hover:bg-white"
                      aria-label="Foto successiva"
                    >
                      <ChevronRight size={22} />
                    </button>
                    <p className="absolute top-3 left-1/2 -translate-x-1/2 z-10 text-xs font-bold text-slate-typography/60 bg-white/90 px-3 py-1 rounded-full shadow-sm">
                      {currentImg + 1} / {normalizedImages.length}
                    </p>
                  </>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center text-stone-300 py-16">
                {animal.species === 'Cane' ? <Dog size={72} /> : animal.species === 'Gatto' ? <Cat size={72} /> : <Star size={72} />}
                <p className="mt-4 text-sm font-medium text-slate-typography/40">Nessuna foto disponibile</p>
              </div>
            )}
          </div>

          {normalizedImages.length > 1 && (
            <div className="shrink-0 border-t border-stone-200/70 bg-stone-100 px-4 py-3">
              <div className="flex gap-2 overflow-x-auto justify-center">
                {normalizedImages.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setCurrentImg(i)}
                    className={cn(
                      'shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden border-2 transition-all',
                      i === currentImg ? 'border-primary ring-2 ring-primary/20' : 'border-stone-200/80 opacity-75 hover:opacity-100'
                    )}
                    aria-label={`Mostra foto ${i + 1}`}
                  >
                    <img src={src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(modal, document.body);
}

const DESCRIPTION_PREVIEW_LINES = 3;

function DescriptionPreview({ text }: { text: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const normalized = text.replace(/\s+/g, ' ').trim();
  const [preview, setPreview] = useState(normalized);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const el = textRef.current;
    if (!wrap || !el) return;

    const apply = () => {
      const words = normalized.split(' ').filter(Boolean);
      const lineHeight = parseFloat(getComputedStyle(el).lineHeight);
      if (!words.length || !Number.isFinite(lineHeight) || lineHeight <= 0) {
        el.textContent = normalized;
        setPreview((current) => (current === normalized ? current : normalized));
        return;
      }

      const maxHeight = lineHeight * DESCRIPTION_PREVIEW_LINES + 0.5;
      const fits = (value: string) => {
        el.textContent = value;
        return el.scrollHeight <= maxHeight;
      };

      let next = normalized;
      if (!fits(normalized)) {
        let low = 1;
        let high = words.length - 1;
        let best = 1;
        while (low <= high) {
          const mid = Math.floor((low + high) / 2);
          if (fits(words.slice(0, mid).join(' '))) {
            best = mid;
            low = mid + 1;
          } else {
            high = mid - 1;
          }
        }
        next = words.slice(0, best).join(' ');
      }

      el.textContent = next;
      setPreview((current) => (current === next ? current : next));
    };

    apply();
    let lastWidth = wrap.clientWidth;
    const observer = new ResizeObserver(() => {
      const width = wrap.clientWidth;
      if (width === lastWidth) return;
      lastWidth = width;
      apply();
    });
    observer.observe(wrap);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) apply();
    });

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [normalized]);

  return (
    <div ref={wrapRef} className="mb-4 flex-grow">
      <p ref={textRef} className="text-slate-typography/60 text-sm leading-relaxed">
        {preview}
      </p>
    </div>
  );
}

function AnimalCard({ animal, onOpen }: { animal: Animal; onOpen: () => void }) {
  const [currentImg, setCurrentImg] = useState(0);
  const normalizedImages = getNormalizedImages(animal);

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

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      className="group bg-white rounded-[2.5rem] overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      aria-label={`Apri scheda di ${animal.name}`}
    >
      <div className="relative h-72 overflow-hidden bg-stone-100 pointer-events-none">
        {normalizedImages.length > 0 ? (
          <img
            src={normalizedImages[currentImg]}
            alt={animal.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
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
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-white/85 rounded-full flex items-center justify-center text-slate-typography shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white pointer-events-auto"
              aria-label="Anteprima foto precedente"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-white/85 rounded-full flex items-center justify-center text-slate-typography shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white pointer-events-auto"
              aria-label="Anteprima foto successiva"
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
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-center gap-3 mb-4 min-h-8">
          <h3 className="text-2xl font-bold text-slate-typography font-serif leading-none">{animal.name}</h3>
          <span className="shrink-0 whitespace-nowrap text-primary font-bold text-sm bg-primary/5 px-3 py-1 rounded-lg">
            {calculateAgeLabel(animal.birth_date, animal.age)}
          </span>
        </div>

        <div className="flex flex-wrap content-start gap-2 mb-6 min-h-[3.75rem]">
          {animal.breed && (
            <span className="text-[12px] bg-soft-gray text-slate-typography/60 px-3 py-1 rounded-full font-bold uppercase transition-colors group-hover:bg-primary/10 group-hover:text-primary">
              {animal.breed}
            </span>
          )}
          {animal.size && (
            <span className="text-[12px] bg-soft-gray text-slate-typography/60 px-3 py-1 rounded-full font-bold uppercase">
              {animal.size}
            </span>
          )}
          <span className="text-[12px] bg-soft-gray text-slate-typography/60 px-3 py-1 rounded-full font-bold uppercase">
            {animal.sex}
          </span>
        </div>

        <DescriptionPreview text={animal.health_issues?.trim() || 'Descrizione in aggiornamento...'} />
        <p className="text-primary text-xs font-bold uppercase tracking-wide">Clicca per vedere la scheda completa</p>
      </div>
    </article>
  );
}

export interface AnimalListingProps {
  variant: AnimalListingVariant;
  embedded?: boolean;
  title?: string;
  subtitle?: string;
}

export function AnimalListing({ variant, embedded = false, title, subtitle }: AnimalListingProps) {
  const config = VARIANT_CONFIG[variant];
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialSpeciesParam = searchParams.get('species') || '';
  const initialSpecies = ['Cane', 'Gatto'].includes(initialSpeciesParam) ? initialSpeciesParam : '';

  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [species, setSpecies] = useState(initialSpecies);
  const [sex, setSex] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const data = await fetchAnimals({
          group: config.fetchGroup,
          species: config.showSpeciesFilter && species ? species : undefined,
        });
        setAnimals(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [config.fetchGroup, config.showSpeciesFilter, species]);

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
    if (!embedded && variant === 'casa') {
      router.push('/cercano-casa');
    }
  };

  const filtersBar = (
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

      {config.showSpeciesFilter && (
        <div className="flex bg-soft-gray p-1 rounded-xl border border-stone-100">
          {[
            { id: '', label: 'Tutti', icon: Star },
            { id: 'Cane', label: 'Cani', icon: Dog },
            { id: 'Gatto', label: 'Gatti', icon: Cat },
          ].map((opt) => (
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
      )}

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
  );

  const gridSection = (
    <section className={cn(embedded ? 'max-w-7xl mx-auto' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16')}>
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-[2.5rem] h-[500px] animate-pulse border border-stone-100" />
          ))}
        </div>
      ) : filteredAnimals.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredAnimals.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} onOpen={() => setSelectedAnimal(animal)} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 md:py-40">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm border border-stone-100 text-stone-300">
            <Search size={40} />
          </div>
          <h2 className="text-3xl font-bold text-slate-typography mb-4 font-serif">Nessun risultato trovato</h2>
          <p className="text-slate-typography/60 mb-10 max-w-md mx-auto leading-relaxed">
            {variant === 'distanza'
              ? 'Al momento non ci sono cani disponibili per adozione a distanza. Torna a trovarci presto!'
              : 'Prova a cambiare i filtri o la parola chiave di ricerca per trovare i nostri piccoli amici.'}
          </p>
          <button
            onClick={clearFilters}
            className="bg-primary text-white px-10 py-4 rounded-2xl font-bold shadow-md hover:bg-primary-hover active:scale-95 transition-all outline-none"
          >
            {variant === 'distanza' ? 'Rimuovi filtri' : 'Mostra Tutti gli Animali'}
          </button>
        </div>
      )}
    </section>
  );

  if (embedded) {
    return (
      <>
        <div className="mb-10">{filtersBar}</div>
        {gridSection}
        {selectedAnimal && (
          <AnimalDetailModal
            animal={selectedAnimal}
            onClose={() => setSelectedAnimal(null)}
            contactTipo={config.contactTipo}
            ctaLabel={config.ctaLabel}
            modalBadge={config.modalBadge}
          />
        )}
      </>
    );
  }

  return (
    <>
      <section className="bg-white/95 backdrop-blur-sm border-b border-stone-100 pt-20 pb-4 sticky top-0 z-30 transition-all shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-typography font-serif mb-1">{title || 'Cercano Casa'}</h1>
              <p className="text-sm text-slate-typography/60">
                {subtitle || 'Tutti i nostri ospiti in attesa di una nuova famiglia.'}
              </p>
            </div>
          </div>
          {filtersBar}
        </div>
      </section>

      {gridSection}

      {selectedAnimal && (
        <AnimalDetailModal
          animal={selectedAnimal}
          onClose={() => setSelectedAnimal(null)}
          contactTipo={config.contactTipo}
          ctaLabel={config.ctaLabel}
          modalBadge={config.modalBadge}
        />
      )}
    </>
  );
}
