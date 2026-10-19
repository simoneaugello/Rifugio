import type { Metadata } from "next";
import { Cookie, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Cookie Policy | Il Vagabondo",
  description: "Informazioni sull'utilizzo dei cookie e delle tecnologie simili sul sito de Il Vagabondo.",
};

const sections = [
  {
    title: "Cosa sono i cookie",
    content: (
      <p>
        I cookie sono piccoli file di testo che i siti visitati inviano al dispositivo dell&apos;utente, dove vengono memorizzati per essere poi ritrasmessi agli stessi siti alla visita successiva. Permettono al sito di ricordare alcune informazioni e di funzionare in modo più efficiente.
      </p>
    ),
  },
  {
    title: "Quali cookie utilizziamo",
    content: (
      <div className="flex flex-col gap-5">
        <div>
          <h3 className="mb-1 font-bold text-slate-800">Cookie tecnici</h3>
          <p>
            Sono necessari per il corretto funzionamento del sito e per consentire la navigazione e l&apos;utilizzo delle sue funzioni. Non richiedono il consenso dell&apos;utente.
          </p>
        </div>
        <div>
          <h3 className="mb-1 font-bold text-slate-800">Cookie analitici</h3>
          <p>
            Utilizziamo strumenti di analisi per comprendere come viene utilizzato il sito e migliorarne i contenuti. I dati vengono trattati in forma aggregata e, quando previsto, solo previo consenso.
          </p>
        </div>
        <div>
          <h3 className="mb-1 font-bold text-slate-800">Cookie di terze parti</h3>
          <p>
            Alcune funzionalità, come mappe o contenuti incorporati, possono installare cookie gestiti da soggetti terzi. Il relativo trattamento è disciplinato dalle informative dei rispettivi fornitori.
          </p>
        </div>
      </div>
    ),
  },
  {
    title: "Gestire le preferenze",
    content: (
      <p>
        Puoi modificare o cancellare i cookie in qualsiasi momento dalle impostazioni del tuo browser. La disattivazione dei cookie tecnici potrebbe impedire il corretto funzionamento di alcune parti del sito. Per maggiori informazioni, consulta la guida del browser che utilizzi.
      </p>
    ),
  },
  {
    title: "Titolare del trattamento",
    content: (
      <p>
        Il titolare del trattamento è Il Vagabondo, con sede in Fraz. Inglesia, Cascina Maglio 1, 10070 Barbania (TO). Per domande sul trattamento dei dati o sui cookie puoi contattarci tramite la pagina <a href="/contatti" className="font-semibold text-primary underline-offset-4 hover:underline">Contatti</a>.
      </p>
    ),
  },
];

export default function CookiesPage() {
  return (
    <main className="min-h-screen bg-soft-gray">
      <section className="border-b border-gray-100 bg-white px-4 py-16 text-center sm:py-20">
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Cookie aria-hidden="true" />
          </div>
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-primary">Trasparenza e controllo</p>
          <h1 className="mb-4 font-serif text-4xl font-bold text-slate-800 sm:text-5xl">Cookie Policy</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-gray-500">
            Ti spieghiamo in modo semplice quali cookie utilizza il sito e come puoi gestire le tue preferenze.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-8 flex items-start gap-4 rounded-2xl border border-primary/15 bg-primary/5 p-5 text-slate-700">
          <ShieldCheck className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
          <p className="text-sm leading-relaxed">
            Questa informativa è aggiornata al <strong>19 ottobre 2026</strong>. Ti consigliamo di consultarla periodicamente per eventuali aggiornamenti.
          </p>
        </div>

        <article className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex flex-col gap-9 text-[15px] leading-7 text-gray-600">
            {sections.map((section, index) => (
              <section key={section.title} className={index > 0 ? "border-t border-gray-100 pt-8" : undefined}>
                <h2 className="mb-3 font-serif text-2xl font-bold text-slate-800">{section.title}</h2>
                {section.content}
              </section>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}
