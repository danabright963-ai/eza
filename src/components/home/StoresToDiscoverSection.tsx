import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Category, CategorySlug, Store } from '../../types';
import { StoreCard } from '../stores/StoreCard';

interface StoresToDiscoverSectionProps {
  stores: readonly Store[];
  categoryMap: ReadonlyMap<CategorySlug, Category>;
  productCountByStore: ReadonlyMap<string, number>;
}

export function StoresToDiscoverSection({
  stores,
  categoryMap,
  productCountByStore,
}: StoresToDiscoverSectionProps) {
  return (
    <section
      aria-labelledby="stores-discover-heading"
      className="border-t border-stone-200 py-12 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="stores-discover-heading"
              className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl"
            >
              Boutiques à découvrir
            </h2>
            <p className="mt-1.5 text-sm text-gray-600 sm:text-base">
              Exemples de vitrines publiques par ville et quartier en République
              du Congo.
            </p>
          </div>
          <Link
            to="/stores"
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[#0F5C43] whitespace-nowrap shrink-0 hover:text-[#0B4734]"
          >
            <span>Toutes les boutiques</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stores.map((store) => (
            <StoreCard
              key={store.id}
              store={store}
              mainCategory={categoryMap.get(store.mainCategorySlug)}
              productCount={productCountByStore.get(store.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
