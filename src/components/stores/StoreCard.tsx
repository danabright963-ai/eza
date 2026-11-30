import { ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatLocation } from '../../lib/formatters';
import type { Category, Store } from '../../types';
import { StoreAvatar } from '../ui/StoreAvatar';

interface StoreCardProps {
  store: Store;
  mainCategory?: Category;
  productCount?: number;
}

export function StoreCard({
  store,
  mainCategory,
  productCount,
}: StoreCardProps) {
  const hasRealCount = typeof productCount === 'number' && productCount > 0;

  return (
    <Link
      to={`/store/${store.slug}`}
      className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5C43]"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <StoreAvatar
            logoUrl={store.logoUrl}
            commercialName={store.commercialName}
            monogram={store.monogram}
            accentTone={store.accentTone}
          />
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0F5C43]"
            aria-hidden="true"
          />
        </div>

        <h3 className="mt-4 text-base font-semibold text-gray-900 group-hover:text-[#0F5C43]">
          {store.commercialName}
        </h3>

        <p className="mt-1 text-xs font-medium text-gray-600">
          {mainCategory?.name ?? 'Boutique'}
        </p>

        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-gray-600">
          {store.description}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-3.5 text-xs text-gray-500">
        <span className="inline-flex items-center gap-1.5 truncate">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-gray-400" aria-hidden="true" />
          <span className="truncate">{formatLocation(store.location)}</span>
        </span>
        {hasRealCount ? (
          <span className="shrink-0 font-medium text-gray-700 tabular-nums">
            {productCount} {productCount > 1 ? 'produits' : 'produit'}
          </span>
        ) : null}
      </div>
    </Link>
  );
}
