import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Cookie, Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Cookie Policy — Il Vagabondo',
  description: 'Informativa sull’uso dei cookie e delle tecnologie simili del sito Il Vagabondo.',
};

const sections = [
  { id: 'cosa-sono', label: 'Cosa sono i cookie' },
  { id: 'quali-usiamo', label: 'Cookie utilizzati' },
  { id: 'gestione', label: 'Gestire le preferenze' },
  { id: 'terze-parti', label: 'Servizi di terze parti' },
  { id: 'contatti', label: 'Contatti' },
];

export default function CookiesPage() {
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
              <Cookie size={28} aria-hidden="true" />
            </div>
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-primary">Trasparenza e fiducia</p>
              <h1 className="font-serif text-4xl font-black tracking-tight text-slate-typography md:text-5xl">Cookie Policy</h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-typography/65">
                Qui trovi informazioni semplici e trasparenti sui cookie utilizzati dal sito del Rifugio Il Vagabondo.
              </p>
              <p className="mt-4 text-sm text-slate-typography/45">Ultimo aggiornamento: 20 ottobre 2026</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 lg:grid-cols-[220px_1fr] lg:items-start">
        <nav aria-label="Indice della cookie policy" className="rounded-2xl border border-stone-200 bg-white p-5 lg:sticky lg:top-8">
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
            <section id="cosa-sono" className="scroll-mt-8">
              <h2 className="mb-3 font-serif text-2xl font-bold text-slate-typography">1. Cosa sono i cookie</h2>
              <p>I cookie sono piccoli file di testo che i siti visitati inviano al dispositivo dell’utente. Permettono, ad esempio, di ricordare alcune preferenze e di mantenere il sito sicuro e funzionante.</p>
              <p className="mt-3">Questa policy integra l’informativa privacy del sito e descrive le tecnologie utilizzate da Il Vagabondo.</p>
            </section>

            <section id="quali-usiamo" className="scroll-mt-8 border-t border-stone-100 pt-10">
              <h2 className="mb-3 font-serif text-2xl font-bold text-slate-typography">2. Cookie utilizzati</h2>
              <div className="overflow-hidden rounded-2xl border border-stone-200">
                <div className="grid gap-2 border-b border-stone-200 bg-stone-50 px-4 py-3 text-xs font-black uppercase tracking-wider text-slate-typography/55 sm:grid-cols-[1fr_1.5fr]">
                  <span>Categoria</span><span>Finalità</span>
                </div>
                <div className="grid gap-2 px-4 py-4 sm:grid-cols-[1fr_1.5fr]"><strong className="text-slate-typography">Tecnici</strong><span>Necessari per il funzionamento del sito, la sicurezza e la gestione della sessione. Non richiedono il consenso.</span></div>
                <div className="grid gap-2 border-t border-stone-100 px-4 py-4 sm:grid-cols-[1fr_1.5fr]"><strong className="text-slate-typography">Preferenze</strong><span>Consentono di ricordare impostazioni e scelte dell’utente, quando disponibili.</span></div>
                <div className="grid gap-2 border-t border-stone-100 px-4 py-4 sm:grid-cols-[1fr_1.5fr]"><strong className="text-slate-typography">Analitici</strong><span>Al momento non utilizziamo cookie analitici di profilazione. Se questa configurazione cambierà, aggiorneremo la policy e richiederemo il consenso quando necessario.</span></div>
              </div>
            </section>

            <section id="gestione" className="scroll-mt-8 border-t border-stone-100 pt-10">
              <h2 className="mb-3 font-serif text-2xl font-bold text-slate-typography">3. Gestire le preferenze</h2>
              <p>Puoi accettare o rifiutare i cookie non necessari attraverso il banner di consenso, quando viene mostrato. Puoi inoltre eliminare i cookie già salvati o bloccarli dalle impostazioni del tuo browser.</p>
              <p className="mt-3">La disattivazione dei cookie tecnici può impedire il corretto funzionamento di alcune parti del sito. Le istruzioni per gestire i cookie sono disponibili nella guida del browser che utilizzi.</p>
            </section>

            <section id="terze-parti" className="scroll-mt-8 border-t border-stone-100 pt-10">
              <h2 className="mb-3 font-serif text-2xl font-bold text-slate-typography">4. Servizi di terze parti</h2>
              <p>Alcune funzionalità tecniche possono essere fornite da fornitori esterni che trattano dati per conto del Titolare. Non utilizziamo cookie di profilazione per mostrare pubblicità personalizzata.</p>
              <p className="mt-3">L’elenco e le finalità dei servizi potranno essere aggiornati insieme alla configurazione del sito. Ti invitiamo a consultare questa pagina dopo eventuali modifiche.</p>
            </section>

            <section id="contatti" className="scroll-mt-8 border-t border-stone-100 pt-10">
              <h2 className="mb-3 font-serif text-2xl font-bold text-slate-typography">5. Contatti</h2>
              <p>Per domande sull’uso dei cookie o per esercitare i tuoi diritti puoi contattare il Titolare del trattamento:</p>
              <a href="mailto:casadelcanevagabondo@libero.it" className="mt-3 inline-flex items-center gap-2 font-semibold text-primary hover:text-primary-hover">
                <Mail size={16} aria-hidden="true" />
                casadelcanevagabondo@libero.it
              </a>
              <p className="mt-3">Per maggiori informazioni sul trattamento dei dati personali consulta la <Link href="/privacy" className="font-semibold text-primary hover:text-primary-hover">Privacy Policy</Link>.</p>
            </section>

            <p className="border-t border-stone-100 pt-8 text-sm text-slate-typography/55">Questa informativa può essere aggiornata in caso di modifiche normative, tecniche o ai servizi utilizzati dal sito.</p>
          </div>
        </article>
      </div>
    </main>
  );
}
