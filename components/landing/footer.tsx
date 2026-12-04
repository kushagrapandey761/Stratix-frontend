import { BrandLogo } from '../ui/brand-logo';

export function Footer() {
  return (
    <footer className="border-t border-[#3b3c32] py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <BrandLogo size={24} />
        </div>
        <p className="text-xs leading-5 text-[#b8b3a5]">
          Not affiliated with Riot Games. Valorant and all related marks are property of Riot Games, Inc.
        </p>
        <p className="text-xs text-[#b8b3a5] font-tactical">© 2025 STRATIX</p>
      </div>
    </footer>
  );
}
