import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Mail, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy — Il Vagabondo',
  description: 'Informativa sul trattamento dei dati personali del sito Il Vagabondo.',
};

const sections = [
  { id: 'titolare', label: 'Titolare del trattamento' },
  { id: 'dati', label: 'Dati trattati' },
  { id: 'finalita', label: 'Finalità e basi giuridiche' },
  { id: 'conservazione', label: 'Conservazione e sicurezza' },
  { id: 'diritti', label: 'I tuoi diritti' },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-soft-gray">
      <section className="relative overflow-hidden border-b border-stone-100 bg-white pb-12 pt-24">
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-5xl px-4">
          <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-hover">
            <ArrowLeft size={16} aria-hidden="true" />
            Torna alla home
          </Link>
          <div className="flex items-start gap-5">
            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary sm:flex">
              <ShieldCheck size={28} aria-hidden="true" />
            </div>
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-primary">Trasparenza e fiducia</p>
              <h1 className="font-serif text-4xl font-black tracking-tight text-slate-typography md:text-5xl">Privacy Policy</h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-typography/65">
                In questa pagina trovi tutte le informazioni sul trattamento dei dati personali quando visiti il sito del Rifugio Il Vagabondo.
              </p>
              <p className="mt-4 text-sm text-slate-typography/45">Ultimo aggiornamento: 19 ottobre 2026</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 lg:grid-cols-[220px_1fr] lg:items-start">
        <nav aria-label="Indice della privacy policy" className="rounded-2xl border border-stone-200 bg-white p-5 lg:sticky lg:top-8">
          <p className="mb-3 text-xs font-black uppercase tracking-widest text-slate-typography/45">In questa pagina</p>
          <ul className="space-y-2 border-l border-stone-200">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="-ml-px block border-l-2 border-transparent py-1 pl-3 text-sm text-slate-typography/65 transition-colors hover:border-primary hover:text-primary">
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <article className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="space-y-10 text-[15px] leading-7 text-slate-typography/75">
            <section id="titolare" className="scroll-mt-8">
              <h2 className="mb-3 font-serif text-2xl font-bold text-slate-typography">1. Titolare del trattamento</h2>
              <p>Il Titolare del trattamento è <strong className="text-slate-typography">Casa del Cane Vagabondo ODV</strong>, con sede in Italia.</p>
              <p className="mt-3">Per qualsiasi domanda relativa alla privacy puoi scrivere a:</p>
              <a href="mailto:casadelcanevagabondo@libero.it" className="mt-2 inline-flex items-center gap-2 font-semibold text-primary hover:text-primary-hover">
                <Mail size={16} aria-hidden="true" />
                casadelcanevagabondo@libero.it
              </a>
            </section>

            <section id="dati" className="scroll-mt-8 border-t border-stone-100 pt-10">
              <h2 className="mb-3 font-serif text-2xl font-bold text-slate-typography">2. Dati personali trattati</h2>
              <p>Durante la navigazione e l&apos;utilizzo dei servizi del sito possono essere trattati:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li><strong className="text-slate-typography">Dati di navigazione</strong>, come indirizzo IP, browser, dispositivo e informazioni tecniche necessarie al funzionamento del sito.</li>
                <li><strong className="text-slate-typography">Dati forniti volontariamente</strong> quando ci contatti, come nome, indirizzo email e contenuto del messaggio.</li>
                <li><strong className="text-slate-typography">Cookie e tecnologie simili</strong>, secondo quanto descritto nella Cookie Policy.</li>
              </ul>
            </section>

            <section id="finalita" className="scroll-mt-8 border-t border-stone-100 pt-10">
              <h2 className="mb-3 font-serif text-2xl font-bold text-slate-typography">3. Finalità e basi giuridiche</h2>
              <p>I dati sono trattati per rispondere alle richieste inviate tramite i moduli di contatto, fornire le informazioni richieste, gestire le comunicazioni con te e garantire la sicurezza e il corretto funzionamento del sito.</p>
              <p className="mt-3">Il trattamento si basa sull&apos;esecuzione di una richiesta dell&apos;interessato, sull&apos;adempimento di obblighi di legge e, quando necessario, sul tuo consenso. I dati non vengono utilizzati per finalità diverse da quelle indicate senza una nuova informativa.</p>
            </section>

            <section id="conservazione" className="scroll-mt-8 border-t border-stone-100 pt-10">
              <h2 className="mb-3 font-serif text-2xl font-bold text-slate-typography">4. Conservazione e sicurezza</h2>
              <p>I dati sono conservati per il tempo necessario a gestire la richiesta e, successivamente, per il periodo richiesto dagli obblighi di legge o per tutelare i diritti del Titolare. Adottiamo misure tecniche e organizzative adeguate per proteggerli da accessi non autorizzati, perdita o divulgazione.</p>
              <p className="mt-3">I dati possono essere trattati da fornitori tecnici che supportano il funzionamento del sito, nominati responsabili del trattamento quando previsto dalla normativa.</p>
            </section>

            <section id="diritti" className="scroll-mt-8 border-t border-stone-100 pt-10">
              <h2 className="mb-3 font-serif text-2xl font-bold text-slate-typography">5. I tuoi diritti</h2>
              <p>In qualsiasi momento puoi chiedere l&apos;accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione del trattamento o opporti al trattamento nei casi previsti dagli articoli 15–22 del GDPR. Puoi inoltre revocare il consenso prestato.</p>
              <p className="mt-3">Per esercitare i tuoi diritti scrivi a <a href="mailto:casadelcanevagabondo@libero.it" className="font-semibold text-primary hover:text-primary-hover">casadelcanevagabondo@libero.it</a>. Hai anche il diritto di proporre reclamo al Garante per la protezione dei dati personali.</p>
            </section>

            <p className="border-t border-stone-100 pt-8 text-sm text-slate-typography/55">Questa informativa può essere aggiornata per riflettere modifiche normative o del sito. La versione pubblicata in questa pagina è quella attualmente in vigore.</p>
          </div>
        </article>
      </div>
    </main>
  );
}
