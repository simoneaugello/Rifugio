
'use client';

import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Heart, ExternalLink } from 'lucide-react';
import { footerData, navigation } from '@/data/mock';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-800 border-t border-slate-900 text-white">
      {/* Top Tier: Partners / Support */}
      <div className="border-b border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-bold opacity-50 uppercase tracking-widest mb-8">Hanno fiducia in noi</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-10">
            <a href="https://www.mondobestia.it/" target="_blank" rel="noopener noreferrer" aria-label="Apri sito Mondo Bestia">
              <img
                src="/img/global/mondo_bestia.png"
                alt="Mondo Bestia"
                className="h-14 sm:h-16 w-auto max-w-[160px] object-contain opacity-90 hover:opacity-100 transition-opacity"
              />
            </a>
            <a href="https://lagraria-to.it/" target="_blank" rel="noopener noreferrer" aria-label="Apri sito L'Agraria">
              <img
                src="/img/global/lagraria.png"
                alt="Lagraria"
                className="h-14 sm:h-16 w-auto max-w-[160px] object-contain opacity-90 hover:opacity-100 transition-opacity"
              />
            </a>
            <a href="https://www.ilpelosauro.it/" target="_blank" rel="noopener noreferrer" aria-label="Apri sito Il Pelosauro">
              <img
                src="/img/global/ilpelosauro-logo-e1448052895627-IlPelosauro.jpg.jpeg"
                alt="Il Pelosauro"
                className="h-14 sm:h-16 w-auto max-w-[160px] object-contain opacity-90 hover:opacity-100 transition-opacity"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Middle Tier: Main Content */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand */}
            <div className="lg:col-span-4">
              <Link href="/" className="block mb-6">
                <img
                  src="/img/global/logo.png"
                  alt="Il Vagabondo"
                  className="h-28 sm:h-32 w-auto object-contain"
                />
              </Link>
              <p className="text-white/70 leading-relaxed mb-8">
                Un rifugio, una casa temporanea, un trampolino verso una nuova vita. Dal 1996 operiamo con passione nel territorio del Canavese.
              </p>
              <div className="flex gap-4">
                <a href="https://www.facebook.com/casadelcanevagabondo/?locale=it_IT" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="https://www.instagram.com/rifugio_casadelcanevagabondo/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  <Instagram size={20} />
                </a>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="lg:col-span-2">
              <h3 className="text-lg font-bold mb-6 font-serif">Navigazione</h3>
              <ul className="space-y-4">
                {navigation.allPages.map(link => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-white/70 hover:text-primary transition-colors">{link.name}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dove Siamo */}
            <div className="lg:col-span-3">
              <h3 className="text-lg font-bold mb-6 font-serif">Dove Siamo</h3>
              <ul className="space-y-4 text-white/70 pr-4">
                <li className="flex items-start gap-3">
                  <MapPin className="text-primary flex-shrink-0 mt-0.5" size={20} />
                  <a href="https://maps.app.goo.gl/Gc3XfdeuCfyLfgpm6" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    Fraz. Inglesia,<br />Cascina Maglio 1,<br />10070 Barbania (TO)
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="text-primary flex-shrink-0" size={20} />
                  <span>{footerData.contact.phone}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="text-primary flex-shrink-0 mt-0.5" size={20} />
                  <span className="break-all sm:break-normal break-words">{footerData.contact.email}</span>
                </li>
              </ul>
            </div>

            {/* Donate */}
            <div className="lg:col-span-3">
              <h3 className="text-lg font-bold mb-6 font-serif">Sostienici Ora</h3>
              <p className="text-white/70 mb-6 text-sm">Il tuo contributo diretto salva delle vite. Trova le coordinate bancarie per aiutarci.</p>
              <Link href="/aiutarci#donazioni" className="w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-xl font-bold shadow-md transition-all flex items-center justify-center gap-2 active:scale-95">
                <Heart size={18} fill="currentColor" /> Dona Ora
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Tier: Legal + Area Riservata */}
      <div className="border-t border-white/10 py-8 text-center text-sm text-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p>
              Casa del Cane Vagabondo – P.IVA 08545780010
              <br />
              Fraz. Inglesia,Cascina Maglio 1,10070 Barbania (TO)
              <br />
              ©2026 Casa del cane vagabondo All Rights Reserved.
            </p>
            <div className="flex gap-6 items-center">
              {footerData.links.map(link => (
                <Link key={link.name} href={link.href} className="hover:text-primary transition-colors">{link.name}</Link>
              ))}
              <span className="w-px h-4 bg-white/20" />
              <Link href="/admin" className="text-white/40 hover:text-primary transition-colors text-xs">
                Area Riservata
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
