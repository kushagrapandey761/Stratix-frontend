'use client';

import Link from 'next/link';
import { Plus } from 'lucide-react';
import { BrandLogo } from '../ui/brand-logo';

export function Navbar({ onCreateClick, onJoinClick }: { onCreateClick: () => void; onJoinClick: () => void }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-[#3b3c32] bg-[#191a15]/95">
      <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <BrandLogo showTag />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {["Features", "How It Works", "Maps"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-sm font-display text-[#b8b3a5] transition-colors hover:text-[#ece8dc]"
            >
              {item}
            </a>
          ))}
          <Link
            href="/dashboard"
            className="text-sm font-display text-[#b8b3a5] transition-colors hover:text-[#ece8dc]"
          >
            Dashboard
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onJoinClick}
            className="hidden cursor-pointer px-3 py-1.5 text-sm font-display text-[#b8b3a5] transition-colors hover:text-[#ece8dc] sm:block"
          >
            Join Room
          </button>
          <button
            onClick={onCreateClick}
            className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#617143] px-4 py-2 text-sm font-display font-medium text-white transition-colors hover:bg-[#52613a]"
          >
            <Plus className="w-3.5 h-3.5" />
            Create Room
          </button>
        </div>
      </div>
    </nav>
  );
}
