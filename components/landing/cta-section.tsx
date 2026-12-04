'use client';

import Link from 'next/link';
import { ChevronRight, Plus } from 'lucide-react';

export function CtaSection({ onCreateClick }: { onCreateClick: () => void }) {
  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="relative overflow-hidden rounded-2xl border border-[#3b3c32] bg-[#22231d] p-8 md:p-12">
          <div className="relative">
            <div className="mb-4 text-sm font-medium text-[#bac795]">
              Bring your team to the map
            </div>
            <h2 className="mb-4 font-display text-3xl font-medium text-[#ece8dc] md:text-5xl">
              Plan the next round.
              <br />
              Together.
            </h2>
            <p className="mb-8 max-w-lg mx-auto text-sm text-[#b8b3a5]">
              Open a room, choose a map, and make the plan visible to everyone.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={onCreateClick}
                className="flex cursor-pointer items-center gap-2 rounded-lg bg-[#617143] px-6 py-3 font-display font-medium text-white transition-colors hover:bg-[#52613a]"
              >
                <Plus className="w-4 h-4" />
                Create a room
              </button>
              <Link
                href="/dashboard"
                className="flex items-center gap-2 rounded-lg border border-[#3b3c32] px-6 py-3 font-display text-[#b8b3a5] transition-colors hover:border-[#525447] hover:text-[#ece8dc]"
              >
                View Dashboard
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
