import React from 'react';

export const metadata = {
  title: 'Pensione del Vagabondo — Il Vagabondo',
  description: 'Servizio pensione 5 stelle per cani a Barbania (TO). Ampi spazi verdi, diete personalizzate.',
};

const features = [
  { icon: 'info', title: 'Aree verdi sull\'erba', desc: 'Ampi spazi di sgambamento nella campagna canavesana per corse e giochi nel verde.' },
  { icon: 'info', title: 'Diete personalizzate', desc: 'Rispettiamo le esigenze alimentari del tuo cane, incluse diete speciali prescritte dal veterinario.' },
  { icon: 'info', title: 'Cure e affetto', desc: 'Il tuo cane sarà accudito come un ospite speciale, con cura e attenzione individuali.' },
  { icon: 'info', title: 'Ogni taglia', desc: 'Accettiamo cani di tutte le taglie, dai più piccoli ai più grandi.' },
];

const requirements = [
  { icon: 'info', title: 'Libretto sanitario', sub: 'Aggiornato e completo' },
  { icon: 'info', title: 'Vaccini in regola', sub: 'Obbligatori e aggiornati' },
  { icon: 'info', title: 'Microchip', sub: 'Identificazione obbligatoria' },
];

export default function PensionePage() {
  return (
    <main className="min-h-screen bg-soft-gray">
      {/* Hero */}
      <section className="relative h-96 overflow-hidden bg-slate-400 flex items-center justify-center">
        <img
          src="/img/pensione/WhatsApp%20Image%202026-05-04%20at%2011.16.07.jpeg"
          alt="Pensione del Vagabondo"
          className="absolute inset-0 w-full h-full object-cover object-[center_70%] opacity-90"
        />
        <div className="absolute inset-0 bg-black/25 flex flex-col items-center justify-center text-white text-center px-4">
          <p className="text-3xl mb-2 font-bold text-primary tracking-widest">SOGGIORNO 5 STELLE</p>
          <h1 className="text-5xl font-extrabold mb-3 font-serif">La Pensione del Vagabondo</h1>
          <p className="text-xl text-white/80 max-w-xl">Una casa accogliente per il tuo amico a quattro zampe quando tu non ci sei.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* Description */}
          <div>
            <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">Il Servizio</p>
            <h2 className="text-4xl font-extrabold text-slate-800 mb-6 font-serif">Un&apos;esperienza 5 stelle<br />per il tuo pelosone</h2>
            <p className="text-gray-600 leading-relaxed text-lg mb-4">
              Presso il nostro rifugio offriamo anche un servizio di pensione per cani di ogni taglia. Una vera esperienza a 5 stelle per il tuo pelosone, con aree di sgambamento sull&apos;erba e la possibilità di diete personalizzate.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg mb-8">
              Il tuo cane potrà godersi ampi spazi verdi nella campagna canavesana, in un&apos;atmosfera serena e familiare, accudito con la stessa cura e dedizione che riserviamo ai nostri ospiti fissi.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
               <div className="rounded-2xl overflow-hidden aspect-video shadow-sm">
                <img src="/img/pensione/WhatsApp%20Image%202026-05-04%20at%2011.24.42.jpeg" alt="Cane in pensione" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-video shadow-sm">
                <img src="/img/pensione/WhatsApp%20Image%202026-05-04%20at%2011.24.51.jpeg" alt="Area verde pensione" className="w-full h-full object-cover object-[center_70%] hover:scale-105 transition-transform duration-500" />
              </div>
            </div>

            <a
              href="tel:+393396341390"
              className="inline-flex items-center gap-2 bg-primary text-white font-bold px-8 py-4 rounded-2xl hover:bg-primary-hover transition-all shadow-md active:scale-95"
            >
              Prenota ora: 339-6341390
            </a>
          </div>
          <div className="bg-white rounded-3xl p-8 border border-stone-200 shadow-sm">
            <h3 className="text-xl font-extrabold text-slate-800 mb-6 font-serif">Requisiti per la Pensione</h3>
            <p className="text-gray-500 mb-6 text-sm">Per garantire la salute e sicurezza di tutti gli ospiti, è obbligatorio presentare:</p>
            <div className="space-y-3">
              {requirements.map(r => (
                <div key={r.title} className="flex items-center gap-4 bg-soft-gray p-4 rounded-xl">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs uppercase">Ok</div>
                  <div>
                    <p className="font-bold text-slate-800">{r.title}</p>
                    <p className="text-sm text-gray-500">{r.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(f => (
            <div key={f.title} className="bg-soft-gray rounded-3xl p-7 text-center border border-stone-200 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary mx-auto mb-4 font-bold border border-primary/20 italic">i</div>
              <h3 className="text-lg font-bold text-slate-800 mb-2 font-serif">{f.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-soft-gray py-20 px-4 border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-slate-800 mb-4 font-serif">La Struttura</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Ampi spazi, tanto verde e recinti pensati per la massima sicurezza e il comfort di ogni ospite.
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[250px]">
            <div className="rounded-3xl overflow-hidden shadow-sm relative group col-span-2 row-span-2">
              <img src="/img/pensione/vagabondopark16624-2-1.jpg" alt="Vagabondo Park" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-sm relative group col-span-2">
              <img src="/img/pensione/WhatsApp%20Image%202026-05-04%20at%2011.27.36.jpeg" alt="Interno box" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-sm relative group">
              <img src="/img/pensione/sentiero16624-1.jpg" alt="Sentiero" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-sm relative group">
              <img src="/img/pensione/rose16624-1.jpg" alt="Fiori e alberi" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-sm relative group col-span-2">
              <img src="/img/pensione/photo-2024-06-16-17-00-29.jpg" alt="Spazio recinti" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-sm relative group col-span-2 lg:col-span-1">
              <img src="/img/pensione/pollaio16624-1.jpg" alt="Aree natura" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-sm relative group lg:row-span-2 lg:col-span-1">
              <img src="/img/pensione/whatsapp-image-2024-05-30-at-17.26.36-1.jpeg" alt="Ospiti in pensione" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-sm relative group lg:col-span-2">
              <img src="/img/pensione/retrobox16624-1.jpg" alt="Retro box" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-white py-16 px-4 text-center">
        <h2 className="text-3xl font-extrabold mb-3 font-serif">Prenota un posto per il tuo cane</h2>
        <p className="text-white/80 max-w-lg mx-auto mb-6">Chiamaci per verificare disponibilità e tariffe. Solo su prenotazione.</p>
        <a href="tel:+393396341390" className="inline-block bg-white text-primary font-bold px-8 py-4 rounded-2xl hover:bg-white/90 transition-all shadow-lg active:scale-95">
          339-6341390
        </a>
      </section>
    </main>
  );
}
