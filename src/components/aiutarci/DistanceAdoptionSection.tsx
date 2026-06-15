'use client';

import React, { Suspense } from 'react';
import { AnimalListing } from '@/components/animals/AnimalListing';

export function DistanceAdoptionSection() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-primary border-t-transparent" />
        </div>
      }
    >
      <AnimalListing variant="distanza" embedded />
    </Suspense>
  );
}
