import Image from 'next/image';

interface BrandLogoProps {
  size?: number;
  showTag?: boolean;
}

export function BrandLogo({ size = 32, showTag = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2">
      <Image src="/stratix-mark.svg" alt="" width={size} height={size} />
      <span
        className={`font-display font-medium text-[#ece8dc] tracking-[0.05em] uppercase ${
          size < 28 ? 'text-sm' : size < 32 ? 'text-base' : 'text-lg'
        }`}
      >
        STRATIX
      </span>
      {showTag && (
          <span className="text-[9px] font-tactical text-[#bac795] tracking-widest border border-[#617143]/30 px-1 py-0.5 rounded">
          STRATEGY ROOMS
        </span>
      )}
    </span>
  );
}
