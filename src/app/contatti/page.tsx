'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';

export default function ContattiPage() {
  const [formData, setFormData] = useState({ nome: '', email: '', telefono: '', messaggio: '', tipo: 'info' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const tipo = params.get('tipo');
      if (tipo) {
        setFormData(f => ({ ...f, tipo }));
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Errore invio');
      }
      setStatus('success');
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Errore sconosciuto');
      setStatus('error');
    }
  };

  return (
    <main className="min-h-screen bg-soft-gray">
      {/* Hero */}
      <section className="bg-white border-b border-gray-100 py-16 px-4 text-center">
        <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">Contatti</p>
        <h1 className="text-5xl font-extrabold text-slate-800 mb-4">Scrivici</h1>
        <p className="text-xl text-gray-500 max-w-xl mx-auto">Per adozioni, pensione o informazioni. Rispondiamo entro 24h.</p>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Info sidebar */}
        <div className="lg:col-span-2 space-y-4">
          {[
            { icon: Phone, title: 'Telefono', body: '+39 339 6341390', sub: 'Per urgenze e appuntamenti', href: 'tel:+393396341390' },
            { icon: MapPin, title: 'Indirizzo', body: 'Fraz. Inglesia, Cascina Maglio 1', sub: '10070 Barbania (TO)', href: 'https://maps.app.goo.gl/Gc3XfdeuCfyLfgpm6' },
            { icon: Clock, title: 'Visite', body: 'Solo su appuntamento', sub: 'Chiama per prenotare' },
          ].map(item => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <item.icon size={22} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">{item.title}</h3>
                  {item.href ? (
                    <a href={item.href} className="text-primary font-semibold hover:underline">{item.body}</a>
                  ) : (
                    <p className="text-slate-700 font-medium">{item.body}</p>
                  )}
                  <p className="text-sm text-gray-500 mt-0.5">{item.sub}</p>
                </div>
              </div>
            </motion.div>
          ))}
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=7.59,45.29,7.69,45.35&layer=mapnik&marker=45.32,7.64"
              title="Mappa Barbania"
              className="w-full h-52"
              loading="lazy"
            />
            <div className="p-3">
              <a
                href="https://maps.google.com/?q=Barbania+TO+Cascina+Maglio+1"
                target="_blank" rel="noopener"
                className="block text-center text-primary font-bold text-sm hover:underline"
              >Apri su Google Maps →</a>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            {status === 'success' ? (
              <div className="py-16 text-center">
                <CheckCircle size={64} className="text-emerald-500 mx-auto mb-4" />
                <h2 className="text-2xl font-extrabold text-slate-800 mb-2">Messaggio Inviato!</h2>
                <p className="text-gray-500">Ti risponderemo al più presto. Grazie per averci contattato!</p>
                <button
                  onClick={() => { setStatus('idle'); setFormData({ nome: '', email: '', telefono: '', messaggio: '', tipo: 'info' }); }}
                  className="mt-6 text-primary font-bold hover:underline"
                >Invia un altro messaggio</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-2xl font-extrabold text-slate-800 mb-6">Lascia un messaggio</h2>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">Tipo di richiesta</label>
                  <select
                    value={formData.tipo}
                    onChange={e => setFormData(f => ({ ...f, tipo: e.target.value }))}
                    className="w-full px-4 py-3 bg-soft-gray border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
                  >
                    <option value="info">Informazioni generali</option>
                    <option value="adozione">Adozione animale</option>
                    <option value="adozione-distanza">Adozione animale a distanza</option>
                    <option value="pensione">Prenotazione pensione</option>
                    <option value="volontariato">Diventare volontario</option>
                    <option value="donazione">Donazione</option>
                    <option value="segnalazione">Segnalazione urgente</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">Nome e Cognome *</label>
                    <input
                      type="text" required value={formData.nome}
                      onChange={e => setFormData(f => ({ ...f, nome: e.target.value }))}
                      placeholder="Mario Rossi"
                      className="w-full px-4 py-3 bg-soft-gray border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">Email *</label>
                    <input
                      type="email" required value={formData.email}
                      onChange={e => setFormData(f => ({ ...f, email: e.target.value }))}
                      placeholder="mario@email.com"
                      className="w-full px-4 py-3 bg-soft-gray border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">Telefono</label>
                  <input
                    type="tel" value={formData.telefono}
                    onChange={e => setFormData(f => ({ ...f, telefono: e.target.value }))}
                    placeholder="+39 339 ..."
                    className="w-full px-4 py-3 bg-soft-gray border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">Messaggio *</label>
                  <textarea
                    required value={formData.messaggio} rows={5}
                    onChange={e => setFormData(f => ({ ...f, messaggio: e.target.value }))}
                    placeholder="Scrivi il tuo messaggio..."
                    className="w-full px-4 py-3 bg-soft-gray border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm resize-none"
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 text-red-600 bg-red-50 px-4 py-3 rounded-xl text-sm">
                    <AlertCircle size={16} /> {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-primary hover:bg-primary/90 disabled:opacity-60 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary/20"
                >
                  <Send size={18} />
                  {status === 'loading' ? 'Invio in corso...' : 'Invia Messaggio'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
