'use client';

import React, { useEffect, useState } from 'react';
import { fetchProjects, type Project } from '@/lib/api';
import { CalendarDays, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import ProjectCard from '@/components/projects/ProjectCard';

export default function ProgettiPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchProjects();
        setProjects(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const activeProjects = projects.filter((p) => !p.is_past).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const pastProjects = projects.filter((p) => p.is_past).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <main className="min-h-screen bg-soft-gray">
      <section className="relative pt-24 pb-10 overflow-hidden bg-white border-b border-stone-100">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full opacity-10 pointer-events-none">
          <div className="absolute right-0 top-20 w-96 h-96 bg-primary rounded-full blur-[100px]" />
          <div className="absolute left-0 bottom-0 w-80 h-80 bg-indigo-200 rounded-full blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/5 text-primary text-[10px] font-black uppercase px-4 py-1.5 rounded-full mb-4 border border-primary/10 tracking-[0.2em]">
            Progetti Sul Territorio
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-typography mb-3 font-serif tracking-tight">
            Progetti & Iniziative
          </h1>
          <p className="text-base text-slate-typography/60 max-w-2xl mx-auto leading-relaxed">
            Portiamo avanti progetti educativi e solidali con scuole, aziende e realtà locali per promuovere rispetto, adozioni consapevoli e benessere animale.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12 space-y-20 -mt-2">
        <section>
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-2xl font-bold text-slate-typography font-serif">Progetti Attivi</h2>
            <div className="h-px bg-stone-200 flex-grow" />
            <span className="text-primary font-black text-xs uppercase tracking-tighter bg-white px-4 py-2 rounded-full border border-stone-100 shadow-sm">
              {activeProjects.length} Attivi
            </span>
          </div>

          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="bg-white rounded-3xl h-40 animate-pulse border border-stone-100" />
              ))}
            </div>
          ) : activeProjects.length > 0 ? (
            <div className="space-y-6">
              {activeProjects.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-[2rem] p-10 text-center border border-stone-100 shadow-sm">
              <div className="w-20 h-20 bg-soft-gray rounded-full flex items-center justify-center mx-auto mb-6 text-stone-300">
                <CalendarDays size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-typography mb-2 font-serif">Nessun progetto attivo</h3>
              <p className="text-slate-typography/60 max-w-md mx-auto">
                Stiamo preparando le prossime iniziative. Torna presto per scoprire i nuovi progetti.
              </p>
            </div>
          )}
        </section>

        {pastProjects.length > 0 && (
          <section>
            <div className="flex items-center gap-4 mb-10">
              <h2 className="text-2xl font-bold text-slate-typography font-serif opacity-50">Progetti Conclusi</h2>
              <div className="h-px bg-stone-200 flex-grow opacity-50" />
            </div>
            <div className="space-y-3">
              {pastProjects.map((p) => (
                <ProjectCard key={p.id} project={p} past />
              ))}
            </div>
          </section>
        )}
      </div>

      <section className="bg-white py-24 border-t border-stone-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-8 text-primary">
            <MessageCircle size={32} />
          </div>
          <h2 className="text-4xl font-bold text-slate-typography mb-6 font-serif">Vuoi proporre un progetto con noi?</h2>
          <p className="text-lg text-slate-typography/60 mb-10 leading-relaxed">
            Se rappresenti una scuola, un ente o un’azienda e vuoi costruire un progetto sociale con noi, contattaci.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <a
              href="tel:+393703454094"
              className="inline-flex items-center justify-center gap-2 bg-primary text-white font-bold px-8 py-4 rounded-2xl hover:bg-primary-hover transition-all shadow-md active:scale-95"
            >
              Chiama Tommaso
            </a>
            <a
              href="https://wa.me/393703454094"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-8 py-4 rounded-2xl hover:bg-[#20BE5A] transition-all shadow-md active:scale-95"
            >
              WhatsApp Tommaso
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
