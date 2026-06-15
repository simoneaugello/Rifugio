import React, { Suspense } from 'react';
import { AnimalListing } from '@/components/animals/AnimalListing';

export const metadata = {
  title: 'Cercano Casa — Il Vagabondo',
  description: 'Scopri i nostri cani e gatti in attesa di adozione.',
};

export default function CercanoCasaPage() {
  return (
    <main className="min-h-screen bg-soft-gray pb-24">
      <Suspense
        fallback={
          <div className="flex items-center justify-center min-h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
          </div>
        }
      >
        <AnimalListing variant="casa" />
      </Suspense>
    </main>
  );
}
