'use client';

import React, { useState } from 'react';
import { adminLogin } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { Lock, ArrowRight, Dog } from 'lucide-react';

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { token } = await adminLogin(password);
      localStorage.setItem('adminToken', token);
      router.push('/admin/dashboard');
    } catch (err: any) {
      setError(err.message || 'Password errata');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-soft-gray flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6 text-primary shadow-inner border border-primary/10">
            <Lock size={32} />
          </div>
          <h1 className="text-3xl font-black text-slate-typography mb-2 font-serif">Area Riservata</h1>
          <p className="text-slate-typography/60 font-medium">Accedi per gestire il rifugio</p>
        </div>

        <div className="bg-white rounded-[2.5rem] p-10 shadow-xl border border-stone-100 relative overflow-hidden">
          <form onSubmit={handleLogin} className="space-y-8 relative z-10">
            <div>
              <label className="block text-sm font-bold text-slate-typography/40 uppercase tracking-widest mb-3 ml-1">
                Password di Accesso
              </label>
              <input
                type="password"
                className="w-full bg-soft-gray border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl py-4 px-6 outline-none transition-all font-bold text-xl tracking-widest text-center shadow-inner"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
              />
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl text-center text-sm font-bold animate-shake">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary-hover disabled:bg-primary/50 text-white py-5 rounded-2xl font-black text-lg transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3 active:scale-95"
            >
              {loading ? 'Verifica in corso...' : (
                <>
                  Entra nel Pannello <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          {/* Decorative Paw */}
          <div className="absolute -bottom-6 -right-6 text-slate-typography/5 pointer-events-none -rotate-12">
             <Dog size={120} />
          </div>
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={() => router.push('/')}
            className="text-slate-typography/40 hover:text-primary transition-colors text-sm font-bold"
          >
            &larr; Torna al Sito Pubblico
          </button>
        </div>
      </div>
    </main>
  );
}
