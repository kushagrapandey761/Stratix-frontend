'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, Plus, X } from 'lucide-react';
import { BrandLogo } from '../ui/brand-logo';

export function Navbar({ onCreateClick, onJoinClick }: { onCreateClick: () => void; onJoinClick: () => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 max-h-svh overflow-y-auto border-b border-[#3b3c32] bg-[#191a15]/95">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <BrandLogo showTag />
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            {['Features', 'How It Works', 'Maps'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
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

          <div className="hidden items-center gap-3 lg:flex">
            <button
              onClick={onJoinClick}
              className="cursor-pointer px-3 py-1.5 text-sm font-display text-[#b8b3a5] transition-colors hover:text-[#ece8dc]"
            >
              Join Room
            </button>
            <button
              onClick={onCreateClick}
              className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#617143] px-4 py-2 text-sm font-display font-medium text-white transition-colors hover:bg-[#52613a]"
            >
              <Plus className="h-3.5 w-3.5" />
              Create Room
            </button>
          </div>

          <button
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#3b3c32] text-[#ece8dc] transition-colors hover:border-[#525447] lg:hidden"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div
          id="mobile-navigation"
          className={`${isMenuOpen ? 'block' : 'hidden'} max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-[#3b3c32] py-3 lg:hidden`}
        >
          <div className="flex flex-col">
            {['Features', 'How It Works', 'Maps'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={closeMenu}
                className="rounded-lg px-3 py-2.5 text-sm font-display text-[#b8b3a5] transition-colors hover:bg-[#22231d] hover:text-[#ece8dc]"
              >
                {item}
              </a>
            ))}
            <Link
              href="/dashboard"
              onClick={closeMenu}
              className="rounded-lg px-3 py-2.5 text-sm font-display text-[#b8b3a5] transition-colors hover:bg-[#22231d] hover:text-[#ece8dc]"
            >
              Dashboard
            </Link>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#3b3c32] pt-3">
            <button
              type="button"
              onClick={() => {
                closeMenu();
                onJoinClick();
              }}
              className="rounded-lg border border-[#3b3c32] px-3 py-2.5 text-sm font-display text-[#b8b3a5] transition-colors hover:border-[#525447] hover:text-[#ece8dc]"
            >
              Join Room
            </button>
            <button
              type="button"
              onClick={() => {
                closeMenu();
                onCreateClick();
              }}
              className="flex items-center justify-center gap-1.5 rounded-lg bg-[#617143] px-3 py-2.5 text-sm font-display font-medium text-white transition-colors hover:bg-[#52613a]"
            >
              <Plus className="h-3.5 w-3.5" />
              Create Room
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
