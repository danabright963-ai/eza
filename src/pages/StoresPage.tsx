import { useMemo, useState } from 'react';
import { StoreCard } from '../components/stores/StoreCard';
import { DemoNotice } from '../components/ui/DemoNotice';
import {
  APPROVED_CATEGORIES,
  DEMO_PRODUCTS,
  DEMO_STORES,
} from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { buildCategoryMap, getStoreProductCount } from '../lib/catalog';
import type { CongoCity } from '../types';

export function StoresPage() {
  useDocumentTitle('Boutiques à découvrir — EZA');
  const [cityFilter, setCityFilter] = useState<CongoCity | 'all'>('all');

  const categoryMap = useMemo(() => buildCategoryMap(APPROVED_CATEGORIES), []);

  const productCountByStore = useMemo(() => {
    const map = new Map<string, number>();
    for (const store of DEMO_STORES) {
      map.set(store.id, getStoreProductCount(store.id, DEMO_PRODUCTS));
    }
    return map;
  }, []);

  const availableCities = useMemo(() => {
    const cities = new Set<CongoCity>();
    for (const store of DEMO_STORES) {
      cities.add(store.location.city);
    }
    return Array.from(cities);
  }, []);

  const filteredStores = useMemo(
    () =>
      cityFilter === 'all'
        ? DEMO_STORES
        : DEMO_STORES.filter((store) => store.location.city === cityFilter),
    [cityFilter]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Boutiques publiques
          </h1>
          <p className="mt-2 text-sm text-gray-600 sm:text-base">
            Exemples de vitrines vendeurs classées par ville et quartier en
            République du Congo.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filtrer par ville"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => setCityFilter('all')}
            className={`min-h-10 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
              cityFilter === 'all'
                ? 'border-[#0F5C43] bg-[#0F5C43] text-white'
                : 'border-stone-200 bg-white text-gray-700 hover:border-stone-300'
            }`}
          >
            Toutes les villes
          </button>
          {availableCities.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => setCityFilter(city)}
              className={`min-h-10 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                cityFilter === city
                  ? 'border-[#0F5C43] bg-[#0F5C43] text-white'
                  : 'border-stone-200 bg-white text-gray-700 hover:border-stone-300'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <DemoNotice message="Les boutiques affichées ci-dessous sont des exemples fictifs créés pour illustrer la structure multi-vitrines d’Eza." />
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredStores.map((store) => (
          <StoreCard
            key={store.id}
            store={store}
            mainCategory={categoryMap.get(store.mainCategorySlug)}
            productCount={productCountByStore.get(store.id)}
          />
        ))}
      </div>
    </div>
  );
}
