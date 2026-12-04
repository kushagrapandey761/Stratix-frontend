'use client';

import Image from 'next/image';
import { Map, Plus } from 'lucide-react';
import heroImage from '../../app/assets/images/Hero image.png';

export function Hero({ onCreateClick }: { onCreateClick: () => void }) {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 md:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="max-w-xl">
            <p className="mb-5 text-sm font-medium text-[#bac795]">
              Valorant strategy rooms
            </p>
            <h1 className="font-display text-5xl font-medium leading-[1.04] text-[#ece8dc] md:text-6xl">
              Plan the play
              <br />
              before the round
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-[#b8b3a5]">
              Mark routes, assign agents, and build a shared plan on the map
              with your team in real time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={onCreateClick}
                className="flex h-12 items-center gap-2 rounded-lg bg-[#617143] px-5 font-display font-medium text-white transition-colors hover:bg-[#52613a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bac795]"
              >
                <Plus className="h-4 w-4" />
                Create a room
              </button>
              <a
                href="#how-it-works"
                className="flex h-12 items-center rounded-lg border border-[#3b3c32] px-5 font-display text-[#b8b3a5] transition-colors hover:border-[#525447] hover:text-[#ece8dc]"
              >
                See how it works
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-[#3b3c32] pt-6">
              {[
                { value: "12", label: "Maps" },
                { value: "5v5", label: "Team setup" },
                { value: "Live", label: "Shared planning" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-xl font-medium tabular-nums text-[#ece8dc]">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs text-[#b8b3a5]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-[#171719] p-3 shadow-[0_24px_80px_rgba(0,0,0,0.3)]">
            <div className="flex items-center justify-between border-b border-white/10 px-3 pb-3">
              <div className="flex items-center gap-2 text-sm font-medium text-white">
                <Map className="h-4 w-4 text-[#bac795]" />
                Ascent - A site execute
              </div>
              <span className="text-xs text-[#9298A5]">Team plan</span>
            </div>
            <div className="relative mt-3 aspect-[1917/975] overflow-hidden rounded-xl border border-white/5 bg-[#20211f]">
              <Image
                src={heroImage}
                alt="Stratix tactical planning room showing the Ascent map"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-contain object-center"
              />
            </div>
            <div className="flex items-center justify-between px-3 pt-3 text-xs text-[#9298A5]">
              <span>Round plan</span>
              <span>Shared with your room</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
