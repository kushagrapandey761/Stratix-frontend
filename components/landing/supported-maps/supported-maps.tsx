'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { fetchCompetitiveMaps } from '@/lib/valorant-maps';
import type { IValorantMap } from '@/components/landing/supported-maps/IMapsResponse';

export function SupportedMaps() {
  const [maps, setMaps] = useState<IValorantMap[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {

    async function loadMaps() {
      try {
        setMaps(await fetchCompetitiveMaps());
      } catch (fetchError) {
        setError(fetchError instanceof Error ? fetchError.message : 'Unable to load Valorant maps');
      }
    }

    void loadMaps();
    return () => {};
  }, []);

  return (
    <section id="maps" className="bg-[#2b2c24] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="mb-3 text-sm font-medium text-[#bac795]">Choose a battleground</div>
          <h2 className="font-display text-3xl font-medium text-[#ece8dc] md:text-4xl">
            Maps in the rotation
          </h2>
          <p className="mt-3 mx-auto max-w-xl text-sm text-[#b8b3a5]">
            Open a map in your room and plan the round with your team.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {maps.map((map) => (
            <div
              key={map.uuid}
              className="group relative aspect-square cursor-pointer overflow-hidden rounded-xl border border-[#3b3c32] bg-[#22231d] transition-colors hover:border-[#525447]"
            >
              <Image
                width={400}
                height={400}
                src={map.splash || map.displayIcon}
                alt={map.displayName}
                className="h-full w-full object-cover opacity-65 transition-opacity duration-200 group-hover:opacity-90"
                onError={(event) => {
                  (event.currentTarget as HTMLImageElement).style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2 right-2">
                <div className="text-sm font-display font-medium text-white">{map.displayName}</div>
              </div>
            </div>
          ))}
        </div>

        {error && <p role="alert" className="mt-6 text-center text-xs text-[#bac795]">{error}</p>}
      </div>
    </section>
  );
}
