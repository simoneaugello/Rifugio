import React from 'react';
import Link from 'next/link';
import { Heart, Stethoscope, TreePine, Award, Users, ArrowRight, Home, PawPrint, BedDouble } from 'lucide-react';

export const metadata = {
  title: 'Chi Siamo — Il Vagabondo',
  description: 'La storia e la missione della Casa del Cane Vagabondo a Barbania (TO).',
};

const values = [
  { icon: Heart, title: 'Passione', desc: 'Ogni animale è trattato con amore e dedizione individuale, come se fosse il nostro.' },
  { icon: Stethoscope, title: 'Cure Veterinarie', desc: 'Tutti i nostri ospiti ricevono controlli medici completi, vaccinazioni e sterilizzazione.' },
  { icon: TreePine, title: 'Natura', desc: 'Ampi spazi verdi nella campagna canavesana dove gli animali possono correre liberi.' },
  { icon: Award, title: '30 Anni', desc: 'Dal 1996 al fianco degli animali abbandonati e maltrattati del Piemonte.' },
  { icon: Users, title: 'I Volontari', desc: 'Siamo una grande famiglia unita dall\'amore per chi non ha voce.' },
];

const services = [
  {
    icon: Home,
    title: 'Rifugio',
    desc: 'Un posto sicuro per ogni animale abbandonato o maltrattato.',
    href: '#storia',
  },
  {
    icon: PawPrint,
    title: 'Adozioni',
    desc: 'Trova il compagno di vita che aspettava solo te.',
    href: '/cercano-casa',
  },
  {
    icon: BedDouble,
    title: 'Pensione',
    desc: 'Il tuo cane accudito con cura mentre sei via.',
    href: '/pensione',
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-soft-gray">

      {/* Header — stile progetti */}
      <section className="relative pt-24 pb-10 overflow-hidden bg-white border-b border-stone-100">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full opacity-10 pointer-events-none">
          <div className="absolute right-0 top-20 w-96 h-96 bg-primary rounded-full blur-[100px]" />
          <div className="absolute left-0 bottom-0 w-80 h-80 bg-indigo-200 rounded-full blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/5 text-primary text-[10px] font-black uppercase px-4 py-1.5 rounded-full mb-4 border border-primary/10 tracking-[0.2em]">
            Chi Siamo
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-typography mb-3 font-serif tracking-tight">
            La Casa del Cane Vagabondo
          </h1>
          <p className="text-base text-slate-typography/60 max-w-2xl mx-auto leading-relaxed">
            Da Barbania, nel cuore del Canavese, ci prendiamo cura di chi non ha voce. Dal 1996 accogliamo cani, gatti ed equini con amore, pazienza e dedizione.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12 -mt-2">
        {/* Servizi */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-2xl font-bold text-slate-typography font-serif">Cosa facciamo</h2>
            <div className="h-px bg-stone-200 flex-grow" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {services.map(s => (
              <Link
                key={s.title}
                href={s.href}
                className="group bg-white rounded-3xl p-6 border border-stone-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <s.icon size={20} className="text-primary" />
                </div>
                <p className="text-slate-typography font-bold text-lg mb-1 font-serif">{s.title}</p>
                <p className="text-slate-typography/60 text-sm leading-relaxed">{s.desc}</p>
                <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-primary/60 group-hover:text-primary transition-colors">
                  Scopri <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Foto */}
        <section>
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-2xl font-bold text-slate-typography font-serif">Il nostro rifugio</h2>
            <div className="h-px bg-stone-200 flex-grow" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="aspect-square rounded-3xl overflow-hidden border border-stone-100 bg-white shadow-sm">
              <img src="/img/about/d4s_82001.jpg" alt="Rifugio" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden border border-stone-100 bg-white shadow-sm">
              <img src="/img/about/Foto_chi_siamo.jpeg" alt="Volontari e animali" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden border border-stone-100 bg-white shadow-sm">
              <img src="/img/about/photo-2024-06-16-17-00-27.jpg" alt="Spazi verdi" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden border border-stone-100 bg-white shadow-sm">
              <img src="/img/about/photo-2024-06-16-18-41-04-1.jpg" alt="Ospiti del rifugio" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
          </div>
        </section>
      </div>

      {/* Team */}
      <section className="bg-soft-gray py-20 px-4 border-t border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3 text-center">Chi Siamo</p>
          <h1 className="text-5xl font-extrabold text-slate-800 mb-6 font-serif text-center">La nostra missione,<br />la nostra vita</h1>
          <p className="text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto">
            La Casa del Cane Vagabondo è molto più di un rifugio. Guidata da <strong className="text-slate-700">Patrizia Ceccarelli</strong>, è una grande famiglia immersa nella campagna di Barbania (TO).
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section id="storia" className="max-w-6xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src="/img/about/1-dsc_8771.jpg"
              alt="I cani del rifugio"
              className="rounded-[2.5rem] w-full object-cover shadow-xl -rotate-2"
              style={{ maxHeight: '480px' }}
            />
          </div>
          <div className="space-y-6">
            <div>
              <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">La Nostra Storia</p>
              <h2 className="text-4xl font-extrabold text-slate-800 font-serif">Da oltre 30 anni al fianco degli animali</h2>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg">
              Qui lottiamo ogni giorno contro abbandoni e maltrattamenti. Trovano riparo non solo cani, ma anche cavalli e asini. Non importa il loro passato: qui cerchiamo di fargli ritrovare fiducia negli esseri umani, circondandoli di affetto genuino.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              La struttura è immersa nel verde e nel silenzio del Canavese, l&apos;ambiente perfetto per ridare un po&apos; di serenità agli animali più sfortunati.
            </p>
            <a
              href="/cercano-casa"
              className="inline-block bg-primary text-white font-bold px-8 py-4 rounded-2xl hover:bg-primary-hover transition-all shadow-md active:scale-95"
            >
              Conosci i nostri ospiti
            </a>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-extrabold text-slate-800 mb-3 font-serif">I nostri valori</h2>
            <p className="text-gray-500 text-lg">Ciò che ci guida ogni giorno.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(v => (
              <div key={v.title} className="bg-soft-gray rounded-3xl p-7 text-center hover:shadow-md transition-all border border-stone-200">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <v.icon size={28} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2 font-serif">{v.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-white py-16 px-4 text-center">
        <h2 className="text-3xl font-extrabold mb-3 font-serif">Aiutaci a fare la differenza</h2>
        <p className="text-white/80 max-w-xl mx-auto mb-8">Il rifugio è sostenuto esclusivamente da donazioni private e dal lavoro dei volontari.</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href="/aiutarci" className="bg-white text-primary font-bold px-8 py-4 rounded-2xl hover:bg-white/90 transition-all active:scale-95 shadow-lg">Come Aiutarci</a>
          <a href="/contatti" className="bg-white/10 border border-white/30 text-white font-bold px-8 py-4 rounded-2xl hover:bg-white/20 transition-all active:scale-95">Scrivici</a>
        </div>
      </section>
    </main>
  );
}
