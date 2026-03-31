'use client';

import React from 'react';
import Hero from '@/components/home/Hero';
import OfferingsGrid from '@/components/home/OfferingsGrid';
import StatsCounter from '@/components/home/StatsCounter';
import PillarsSection from '@/components/home/PillarsSection';
import NextEventSection from '@/components/home/NextEventSection';
import NextProjectSection from '@/components/home/NextProjectSection';
import WaysToHelp from '@/components/home/WaysToHelp';
import FAQ from '@/components/home/FAQ';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <OfferingsGrid />
      <StatsCounter />
      <PillarsSection />
      <NextEventSection />
      <NextProjectSection />
      <WaysToHelp />
      <FAQ />
    </main>
  );
}
