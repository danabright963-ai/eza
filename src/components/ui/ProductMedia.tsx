import { useState } from 'react';
import type { CategoryIconName } from '../../types';
import { CategoryIcon } from './CategoryIcon';

interface ProductMediaProps {
  imageUrl?: string;
  alt: string;
  fallbackIconName: CategoryIconName;
  fallbackLabel?: string;
  className?: string;
}

export function ProductMedia({
  imageUrl,
  alt,
  fallbackIconName,
  fallbackLabel,
  className = '',
}: ProductMediaProps) {
  const [hasError, setHasError] = useState(false);

  const showImage = Boolean(imageUrl) && !hasError;

  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden bg-stone-100 ${className}`}
    >
      {showImage ? (
        <img
          src={imageUrl}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-stone-100 via-stone-50 to-stone-200/70 p-4 text-center"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-600 shadow-xs">
            <CategoryIcon name={fallbackIconName} className="h-5 w-5" aria-hidden="true" />
          </div>
          {fallbackLabel ? (
            <span className="max-w-[18ch] truncate text-xs font-medium text-stone-500">
              {fallbackLabel}
            </span>
          ) : null}
        </div>
      )}
    </div>
  );
}
