import { useState } from 'react';
import type { StoreAccentTone } from '../../types';

interface StoreAvatarProps {
  logoUrl?: string;
  commercialName: string;
  monogram: string;
  accentTone: StoreAccentTone;
  size?: 'md' | 'lg';
}

const TONE_CLASSES: Record<StoreAccentTone, string> = {
  emerald: 'bg-[#EEF6F3] text-[#0F5C43] border-[#D3E8DF]',
  slate: 'bg-slate-100 text-slate-800 border-slate-200',
  amber: 'bg-amber-50 text-amber-900 border-amber-200/80',
  stone: 'bg-stone-100 text-stone-800 border-stone-200',
  indigo: 'bg-slate-100 text-slate-900 border-slate-200',
  teal: 'bg-teal-50 text-teal-900 border-teal-200/80',
};

export function StoreAvatar({
  logoUrl,
  commercialName,
  monogram,
  accentTone,
  size = 'md',
}: StoreAvatarProps) {
  const [hasError, setHasError] = useState(false);

  const sizeClass =
    size === 'lg' ? 'h-16 w-16 text-lg rounded-2xl' : 'h-12 w-12 text-sm rounded-xl';

  if (logoUrl && !hasError) {
    return (
      <img
        src={logoUrl}
        alt={`Logo de ${commercialName}`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`${sizeClass} shrink-0 border border-stone-200 object-cover`}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`${sizeClass} ${TONE_CLASSES[accentTone]} flex shrink-0 items-center justify-center border font-semibold tracking-tight`}
    >
      {monogram}
    </div>
  );
}
