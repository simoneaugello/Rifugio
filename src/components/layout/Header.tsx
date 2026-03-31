'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown } from 'lucide-react';
import { navigation, isDropdown, type NavItem } from '@/data/mock';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/* ── Desktop Dropdown ─────────────────────────── */
function DesktopDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const ref = useRef<HTMLDivElement>(null);

  if (!isDropdown(item)) return null;

  const enter = () => { clearTimeout(timeout.current); setOpen(true); };
  const leave = () => { timeout.current = setTimeout(() => setOpen(false), 150); };

  return (
    <div ref={ref} className="relative" onMouseEnter={enter} onMouseLeave={leave}>
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1 text-[14px] text-slate-typography hover:text-primary font-bold transition-colors whitespace-nowrap"
      >
        {item.name}
        <ChevronDown size={14} className={cn('transition-transform duration-200', open && 'rotate-180')} />
      </button>

      {/* Panel */}
      <div
        className={cn(
          'absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-200',
          open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-1 pointer-events-none'
        )}
      >
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 py-2 min-w-[200px]">
          {item.children.map(child => (
            <Link
              key={child.href}
              href={child.href}
              className="block px-5 py-2.5 text-sm text-slate-700 hover:bg-soft-gray hover:text-primary font-medium transition-colors"
              onClick={() => setOpen(false)}
            >
              {child.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Mobile Accordion Item ────────────────────── */
function MobileAccordion({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const [open, setOpen] = useState(false);

  if (!isDropdown(item)) {
    return (
      <Link
        href={item.href}
        className={cn(
          'block px-3 py-3 text-base font-medium rounded-lg',
          item.highlight
            ? 'text-primary bg-primary/5 hover:bg-primary/10'
            : 'text-slate-typography hover:text-primary hover:bg-soft-gray'
        )}
        onClick={onNavigate}
      >
        {item.name}
      </Link>
    );
  }

  return (
    <div>
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center justify-between w-full px-3 py-3 text-base font-medium text-slate-typography hover:text-primary hover:bg-soft-gray rounded-lg transition-colors"
      >
        {item.name}
        <ChevronDown size={18} className={cn('transition-transform duration-200', open && 'rotate-180')} />
      </button>
      <div className={cn('overflow-hidden transition-all duration-300', open ? 'max-h-60' : 'max-h-0')}>
        <div className="pl-6 pb-1 space-y-0.5">
          {item.children.map(child => (
            <Link
              key={child.href}
              href={child.href}
              className="block px-3 py-2.5 text-sm text-slate-600 hover:text-primary hover:bg-soft-gray rounded-lg transition-colors"
              onClick={onNavigate}
            >
              {child.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Header ───────────────────────────────────── */
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  /* Close mobile menu on resize to desktop */
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1280px)');
    const handler = () => { if (mq.matches) setIsOpen(false); };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-soft-gray">
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-3">
              <img
                src="/img/global/logo.png"
                alt="Il Vagabondo"
                className="h-16 w-auto object-contain"
              />
            </Link>
          </div>

          {/* ── Desktop Nav ─────────────────── */}
          <nav className="hidden xl:flex items-center gap-5">
            {navigation.links.map((item) =>
              isDropdown(item) ? (
                <DesktopDropdown key={item.name} item={item} />
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'text-[14px] font-bold transition-colors whitespace-nowrap',
                    item.highlight
                      ? 'text-primary hover:text-primary-hover'
                      : 'text-slate-typography hover:text-primary'
                  )}
                >
                  {item.name}
                </Link>
              )
            )}

            <div className="h-6 w-[1px] bg-soft-gray ml-1 mr-1" />

            <Link
              href={navigation.cta.href}
              className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-2xl font-bold transition-all shadow-sm text-sm whitespace-nowrap active:scale-95"
            >
              {navigation.cta.name}
            </Link>
          </nav>

          {/* ── Mobile hamburger ────────────── */}
          <div className="xl:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-typography hover:bg-soft-gray rounded-lg transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Menu ─────────────────────── */}
      <div
        className={cn(
          'xl:hidden absolute w-full bg-white border-b border-soft-gray transition-all duration-300 ease-in-out overflow-hidden',
          isOpen ? 'max-h-[100vh] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        )}
      >
        <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
          {navigation.links.map((item) => (
            <MobileAccordion key={item.name} item={item} onNavigate={() => setIsOpen(false)} />
          ))}
          <div className="pt-4 px-3">
            <Link
              href={navigation.cta.href}
              className="block w-full text-center bg-primary text-white px-6 py-3 rounded-2xl font-semibold active:scale-95 transition-transform"
              onClick={() => setIsOpen(false)}
            >
              {navigation.cta.name}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
