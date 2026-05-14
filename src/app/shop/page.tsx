'use client';

import React, { useState, useEffect } from 'react';
import { fetchProducts, type Product } from '@/lib/api';
import { ShoppingBag, ChevronLeft, ChevronRight, Euro } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { publicMediaUrl } from '@/lib/mediaUrl';

function ProductCard({ product }: { product: Product }) {
  const [currentImg, setCurrentImg] = useState(0);
  const images = (product.image_url ? [product.image_url, ...(product.images || [])] : (product.images?.length ? product.images : ['/img/placeholder-shop.jpg']))
    .map((u) => publicMediaUrl(u) ?? u);

  const next = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentImg((prev) => (prev + 1) % images.length);
  };

  const prev = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentImg((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full">
      <div className="relative aspect-[4/3] bg-stone-50 overflow-hidden">
        <img
          src={images[currentImg]}
          alt={product.name}
          className="w-full h-full object-contain p-4 transition-transform duration-700 group-hover:scale-105"
        />
        
        {images.length > 1 && (
          <>
            <button 
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-typography shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-typography shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
            >
              <ChevronRight size={20} />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
              {images.map((_, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "w-1.5 h-1.5 rounded-full transition-all",
                    i === currentImg ? "bg-primary w-4" : "bg-stone-300"
                  )} 
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="p-6 flex flex-col flex-grow text-center">
        <h3 className="text-lg font-bold text-slate-typography mb-1 font-serif line-clamp-2">{product.name}</h3>
        <p className="text-[11px] font-semibold text-primary mb-4 uppercase tracking-[0.16em]">
          Offerta solidale — contattaci per i dettagli
        </p>
        <p className="text-slate-typography/60 text-xs mb-5 line-clamp-3 leading-relaxed flex-grow">
          {product.description}
        </p>
        
        <Link
          href={`/contatti?tipo=prodotto&prodotto=${product.name}`}
          className="w-full bg-soft-gray hover:bg-primary hover:text-white text-slate-typography py-3 rounded-2xl text-xs font-bold transition-all text-center active:scale-95 border border-stone-50"
        >
          Ordina Ora
        </Link>
      </div>
    </div>
  );
}

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <main className="min-h-screen bg-soft-gray pb-20">
      {/* Hero Section */}
      <section className="bg-white pt-24 pb-10 border-b border-stone-100 overflow-hidden relative">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase px-4 py-1.5 rounded-full mb-4 border border-emerald-100 tracking-[0.2em]">
            Negozio Solidale
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-typography mb-3 font-serif">
            Regali che fanno del <span className="text-primary italic">bene</span>
          </h1>
          <p className="text-base text-slate-typography/60 max-w-2xl mx-auto leading-relaxed">
            Ogni acquisto sostiene direttamente le spese veterinarie e alimentari del rifugio. Scegli un gadget o un accessorio e aiutaci ad aiutare!
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 py-12 -mt-2">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-[2.5rem] h-[500px] animate-pulse border border-stone-100" />
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-[3rem] p-24 text-center border border-stone-100 shadow-sm max-w-2xl mx-auto">
            <div className="w-20 h-20 bg-soft-gray rounded-full flex items-center justify-center mx-auto mb-8 text-stone-300">
              <ShoppingBag size={40} />
            </div>
            <h2 className="text-2xl font-bold text-slate-typography mb-4 font-serif">Negozio in riallestimento</h2>
            <p className="text-slate-typography/60 mb-10 leading-relaxed">
              Stiamo preparando i nuovi gadget solidali per la stagione. Torna a visitarci tra qualche giorno!
            </p>
          </div>
        )}
      </section>

      {/* Info Stripe */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-primary/5 border border-primary/10 rounded-[2.5rem] p-10 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm">
              <Euro size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-typography">Spedizioni & Consegne</h3>
              <p className="text-slate-typography/60 text-sm">Spediamo in tutta Italia o puoi ritirare al rifugio.</p>
            </div>
          </div>
          <Link
            href="/contatti"
            className="whitespace-nowrap bg-white text-primary font-bold px-8 py-4 rounded-xl hover:bg-primary hover:text-white transition-all shadow-sm"
          >
            Hai domande? Scrivici
          </Link>
        </div>
      </section>
    </main>
  );
}
