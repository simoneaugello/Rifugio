import React from 'react';
import { Euro, Package, HeartHandshake } from 'lucide-react';

export const metadata = {
  title: 'Come Aiutarci — Il Vagabondo',
  description: 'Sostieni la Casa del Cane Vagabondo con Teaming, donazioni o materiale. 1€ al mese fa la differenza.',
};

const steps = [
  { num: '1', title: 'Iscriviti al gruppo Teaming', desc: 'Cerca "Casa del Cane Vagabondo" su Teaming.com e unisciti al nostro gruppo.' },
  { num: '2', title: 'Contribuisci con 1€ al mese', desc: 'Il tuo contributo mensile viene raccolto automaticamente e destinato interamente al rifugio.' },
];

export default function AiutarciPage() {
  return (
    <main className="min-h-screen bg-soft-gray">
      {/* Hero */}
      <section className="relative bg-slate-800 text-white min-h-[400px] flex items-center justify-center w-full px-4 overflow-hidden border-b border-gray-100 py-24">
        <div className="absolute inset-0 z-0">
          <img
            src="/img/aiutarci/WhatsApp%20Image%202026-05-04%20at%2011.21.06.jpeg"
            alt="Sostienici"
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent z-10" />

        <div className="relative z-20 text-center w-full max-w-4xl mx-auto">
          <p className="font-bold text-sm tracking-widest uppercase mb-3 text-primary drop-shadow-md">Sostienici</p>
          <h1 className="text-5xl font-extrabold mb-4 drop-shadow-md">Insieme Facciamo<br />la Differenza</h1>
          <p className="text-white/90 text-xl max-w-xl mx-auto drop-shadow-sm">Siamo una odv. Il tuo aiuto è il nostro motore.</p>
        </div>
      </section>

      {/* Distance Adoption Section */}
      <section className="bg-white py-20 px-4 border-b border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">Sostegno Continuativo</p>
          <h2 className="text-4xl font-extrabold text-slate-800 mb-6 font-serif">Adozione a Distanza</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Non puoi portare a casa un animale ma vuoi comunque cambiargli la vita? Con l'adozione a distanza potrai provvedere alle sue spese e venirlo a trovare quando vuoi.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-10">
            <div className="bg-soft-gray rounded-3xl p-8 border border-gray-100 transition-all hover:shadow-md">
              <h3 className="text-2xl font-bold text-slate-800 mb-2 font-serif">Cani</h3>
              <p className="text-primary font-extrabold text-xl mb-3">Con un piccolo aiuto</p>
              <p className="text-gray-500 text-sm">Contribuisci al cibo e alle cure veterinarie base di un cane del rifugio.</p>
            </div>
            <div className="bg-soft-gray rounded-3xl p-8 border border-gray-100 transition-all hover:shadow-md">
              <h3 className="text-2xl font-bold text-slate-800 mb-2 font-serif">Equini</h3>
              <p className="text-primary font-extrabold text-xl mb-3">Con un piccolo aiuto</p>
              <p className="text-gray-500 text-sm">Aiutaci a sostenere la dieta speciale e le cure necessarie per cavalli e asini.</p>
            </div>
          </div>
          <a
            href="/contatti?tipo=adozione-distanza"
            className="inline-block bg-primary text-white font-bold px-10 py-4 rounded-2xl text-lg hover:bg-primary-hover transition-all shadow-md active:scale-95"
          >
            Richiedi Adozione a Distanza
          </a>
        </div>
      </section>

      {/* Teaming Section */}
      <section className="max-w-3xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">Piccoli Gesti</p>
          <h2 className="text-4xl font-extrabold text-slate-800 mb-4">Teaming: 1€ al mese</h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Iscrivendoti al nostro gruppo Teaming con solo <strong className="text-slate-700">1€ al mese</strong> ci aiuterai a garantire cibo, cure veterinarie e tutto ciò di cui i nostri animali hanno bisogno ogni giorno.
          </p>
        </div>

        <div className="space-y-4 mb-10">
          {steps.map(s => (
            <div key={s.num} className="flex gap-5 items-start bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-primary text-white font-extrabold text-xl flex items-center justify-center flex-shrink-0">{s.num}</div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg">{s.title}</h3>
                <p className="text-gray-500 mt-1">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="https://www.teaming.net/casadelcanevagabondo-grupo-wtmrcjxefv"
            target="_blank"
            rel="noopener"
            className="inline-block bg-primary text-white font-bold px-10 py-4 rounded-2xl text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
          >
            Unisciti su Teaming.net →
          </a>
        </div>
      </section>

      {/* Donazioni e 5x1000 */}
      <section id="donazioni" className="max-w-5xl mx-auto px-4 py-16 scroll-mt-24">
        <div className="bg-white rounded-[3rem] p-8 md:p-14 shadow-xl border border-gray-100 relative overflow-hidden">
          {/* Decorazioni di sfondo per dare calore */}
          <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-64 h-64 bg-amber-100 rounded-full blur-3xl z-0 pointer-events-none opacity-60" />
          <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-80 h-80 bg-primary/10 rounded-full blur-3xl z-0 pointer-events-none opacity-60" />

          <div className="relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-primary shadow-sm border border-primary/20">
                <Euro size={32} />
              </div>
              <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">Sostienici</p>
              <h2 className="text-4xl md:text-5xl font-extrabold font-serif text-slate-800 mb-6">Donazioni e 5×1000</h2>
              <p className="text-lg text-gray-600 leading-relaxed font-medium">
                La Casa del Cane Vagabondo è una ODV sostenuta da privati e volontari. Le vostre donazioni sono fondamentali: ci aiutano a mantenere tutti i nostri animali, fornendo loro le cure, gli alimenti e le sterilizzazioni. Confidiamo nel vostro essenziale aiuto.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Bonifico */}
              <div className="bg-soft-gray border-2 border-transparent hover:border-yellow-200 rounded-[2rem] p-8 transition-all shadow-sm hover:shadow-md flex flex-col justify-center text-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <p className="text-slate-800 font-extrabold text-lg uppercase tracking-wider mb-2 font-serif">Bonifico Bancario</p>
                  <p className="text-gray-500 text-sm mb-4">Intestato a:<br /><strong className="text-slate-700">CASA DEL CANE VAGABONDO</strong></p>
                  <div className="bg-white rounded-xl py-4 px-2 sm:px-4 border border-yellow-100 shadow-inner overflow-x-auto">
                    <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-[1.3rem] font-mono font-bold tracking-tighter text-primary select-all whitespace-nowrap text-center text-ellipsis">
                      IT95K0200831120000101079463
                    </p>
                  </div>
                </div>
              </div>

              {/* 5x1000 */}
              <div className="bg-soft-gray border-2 border-transparent hover:border-blue-200 rounded-[2rem] p-8 transition-all shadow-sm hover:shadow-md flex flex-col justify-center text-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <p className="text-slate-800 font-extrabold text-lg uppercase tracking-wider mb-2 font-serif">Per il tuo 5×1000</p>
                  <p className="text-gray-500 text-sm mb-4">Inserisci la nostra Partita IVA nella tua<br /><strong className="text-slate-700">dichiarazione dei redditi</strong></p>
                  <div className="bg-white rounded-xl py-4 px-2 border border-blue-100 shadow-inner flex items-center justify-center">
                    <p className="text-2xl md:text-3xl font-mono font-bold tracking-widest text-blue-600 select-all">
                      08545780010
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Goods and Volunteering */}
      <section className="bg-soft-gray py-24 px-4 border-t border-gray-100 mt-16">
        <div className="max-w-5xl mx-auto space-y-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4 font-serif">Altre modalità di aiuto</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Ogni piccolo gesto per noi conta moltissimo. Scopri come puoi sostenerci anche senza donazioni in denaro.</p>
          </div>

          {/* Beni Materiali */}
          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-10 hover:shadow-lg transition-all group">
            <div className="w-28 h-28 md:w-40 md:h-40 bg-green-50 rounded-full flex items-center justify-center flex-shrink-0 text-green-500 shadow-inner group-hover:scale-105 transition-transform">
              <Package size={56} />
            </div>
            <div className="flex-grow text-center md:text-left">
              <h3 className="text-3xl font-extrabold text-slate-800 mb-4 font-serif">Dona Beni Materiali</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Cibo per cani, fieno per i cavalli, antiparassitari, coperte calde o vecchi asciugamani. Il consumo quotidiano al rifugio è altissimo. Se volete mandarci o portarci delle pappe e dei materiali, siete i benvenuti!
              </p>
              <a href="/contatti?tipo=beni" className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-4 rounded-2xl transition-all shadow-sm active:scale-95">
                Contattaci per la consegna
              </a>
            </div>
          </div>

          {/* Volontariato */}
          <div id="volontariato" className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-10 hover:shadow-lg transition-all group scroll-mt-24">
            <div className="w-28 h-28 md:w-40 md:h-40 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0 text-blue-500 shadow-inner group-hover:scale-105 transition-transform">
              <HeartHandshake size={56} />
            </div>
            <div className="flex-grow text-center md:text-left">
              <h3 className="text-3xl font-extrabold text-slate-800 mb-4 font-serif">Diventa Volontario</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Hai amore da dare e un po' di tempo libero? I nostri animali hanno bisogno di te. Unisciti alla famiglia del Vagabondo per le passeggiate, la pulizia o semplicemente per regalare coccole a chi ne ha più bisogno.
              </p>
              <a href="/contatti?tipo=volontariato" className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-bold px-8 py-4 rounded-2xl transition-all shadow-sm active:scale-95">
                Proponiti come volontario
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
