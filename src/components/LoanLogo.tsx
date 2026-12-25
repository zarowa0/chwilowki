import { useState } from 'react';
import { getBrandInitials } from '../utils/catalog';

interface BrandLogoAsset {
  src: string;
  width: number;
  height: number;
}

const BRAND_LOGOS: Record<string, BrandLogoAsset> = {
  instafin: { src: '/assets/logos/instafin.webp', width: 123, height: 20 },
  feniko: { src: '/assets/logos/feniko.webp', width: 184, height: 37 },
  'smart-pozyczka': { src: '/assets/logos/smart-pozyczka.webp', width: 130, height: 43 },
  oros: { src: '/assets/logos/oros.webp', width: 493, height: 102 },
  wonga: { src: '/assets/logos/wonga.webp', width: 240, height: 81 },
  'pozyczka-plus': { src: '/assets/logos/pozyczka-plus.webp', width: 167, height: 45 },
  vivigo: { src: '/assets/logos/vivigo.webp', width: 370, height: 100 },
  kuki: { src: '/assets/logos/kuki.webp', width: 191, height: 46 },
  finbo: { src: '/assets/logos/finbo.webp', width: 454, height: 136 },
  'provident-nachwile': { src: '/assets/logos/provident-nachwile.webp', width: 563, height: 105 },
  miloan: { src: '/assets/logos/miloan.webp', width: 450, height: 140 },
};

interface LoanLogoProps {
  offerId: string;
  brand: string;
  isDirectModel: boolean;
  eager?: boolean;
}

/**
 * Zoptymalizowane logotypy WebP dostarczone przez właściciela serwisu (stałe wymiary bez przesunięcia układu).
 * Dla marek bez przekazanego pliku graficznego (np. Rodzinne Pożyczki) lub w razie błędu ładowania
 * wyświetlany jest jednolity typograficzny monogram.
 */
export function LoanLogo({ offerId, brand, isDirectModel, eager = false }: LoanLogoProps) {
  const [hasError, setHasError] = useState(false);
  const logo = BRAND_LOGOS[offerId];

  if (logo && !hasError) {
    return (
      <div className="flex h-12 w-[124px] shrink-0 items-center justify-center border border-line bg-white px-2.5 py-1.5 rounded-[2px] sm:w-[136px]">
        <img
          src={logo.src}
          width={logo.width}
          height={logo.height}
          alt={`Logo ${brand}`}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="max-h-full max-w-full object-contain"
        />
      </div>
    );
  }

  const initials = getBrandInitials(brand);
  const badgeClass = isDirectModel ? 'bg-ink text-white' : 'bg-fanta text-white';

  return (
    <div
      className="flex h-12 w-[124px] shrink-0 items-center justify-center border border-line bg-paper rounded-[2px] sm:w-[136px]"
      aria-hidden="true"
    >
      <span
        className={`inline-flex h-8 w-8 items-center justify-center font-display text-xs font-extrabold tracking-tight rounded-[2px] ${badgeClass}`}
      >
        {initials}
      </span>
    </div>
  );
}
