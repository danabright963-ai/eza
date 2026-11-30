import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Search, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/products/ProductCard';
import { StoreCard } from '../components/stores/StoreCard';
import { DemoNotice } from '../components/ui/DemoNotice';
import { EmptyState } from '../components/ui/EmptyState';
import {
  APPROVED_CATEGORIES,
  DEMO_PRODUCTS,
  DEMO_STORES,
} from '../data';
import { useCatalogSearch } from '../hooks/useCatalogSearch';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  buildCategoryMap,
  buildStoreMap,
  getStoreProductCount,
} from '../lib/catalog';
import type { CategorySlug } from '../types';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const [inputValue, setInputValue] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<
    CategorySlug | 'all'
  >('all');

  useEffect(() => {
    setInputValue(searchParams.get('q') ?? '');
  }, [searchParams]);

  useDocumentTitle(
    inputValue.trim()
      ? `Recherche : ${inputValue.trim()} — EZA`
      : 'Rechercher produits et boutiques — EZA'
  );

  const { products, stores, totalMatches } = useCatalogSearch(
    inputValue,
    selectedCategory
  );

  const storeMap = useMemo(() => buildStoreMap(DEMO_STORES), []);
  const categoryMap = useMemo(() => buildCategoryMap(APPROVED_CATEGORIES), []);

  const productCountByStore = useMemo(() => {
    const map = new Map<string, number>();
    for (const store of DEMO_STORES) {
      map.set(store.id, getStoreProductCount(store.id, DEMO_PRODUCTS));
    }
    return map;
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed) {
      setSearchParams({ q: trimmed });
    } else {
      setSearchParams({});
    }
  };

  const handleClear = () => {
    setInputValue('');
    setSelectedCategory('all');
    setSearchParams({});
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Rechercher sur Eza
        </h1>
        <p className="mt-2 text-sm text-gray-600 sm:text-base">
          Recherchez par nom de produit, nom de boutique ou catégorie dans le
          catalogue de démonstration.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Filtrer les produits et boutiques"
        className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center"
      >
        <label htmlFor="page-search-input" className="sr-only">
          Mot-clé de recherche
        </label>
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <input
            id="page-search-input"
            type="search"
            value={inputValue}
            onChange={(event) => {
              const nextValue = event.target.value;
              setInputValue(nextValue);
              if (nextValue.trim()) {
                setSearchParams({ q: nextValue.trim() }, { replace: true });
              } else {
                setSearchParams({}, { replace: true });
              }
            }}
            placeholder="Ex. surchemise, téléphone, Bacongo, karité…"
            className="min-h-12 w-full rounded-xl border border-stone-300 bg-white pl-10 pr-10 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
          />
          {inputValue ? (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Effacer la recherche"
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-gray-400 hover:bg-stone-100 hover:text-gray-700"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#0F5C43] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#0B4734]"
        >
          Rechercher
        </button>
      </form>

      <div
        role="group"
        aria-label="Filtrer par catégorie"
        className="mt-5 flex gap-2 overflow-x-auto pb-2"
      >
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`min-h-10 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
            selectedCategory === 'all'
              ? 'border-[#0F5C43] bg-[#0F5C43] text-white'
              : 'border-stone-200 bg-white text-gray-700 hover:border-stone-300 hover:text-gray-900'
          }`}
        >
          Toutes
        </button>
        {APPROVED_CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setSelectedCategory(category.slug)}
            className={`min-h-10 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              selectedCategory === category.slug
                ? 'border-[#0F5C43] bg-[#0F5C43] text-white'
                : 'border-stone-200 bg-white text-gray-700 hover:border-stone-300 hover:text-gray-900'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <DemoNotice message="Recherche locale sur les données de démonstration. Les résultats proviennent uniquement du catalogue fictif embarqué dans cette version initiale." />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-sm text-gray-600">
        <p className="tabular-nums">
          {products.length} {products.length > 1 ? 'produits' : 'produit'} et{' '}
          {stores.length} {stores.length > 1 ? 'boutiques' : 'boutique'}
          {inputValue.trim() ? ` pour « ${inputValue.trim()} »` : ''}
        </p>
        {inputValue || selectedCategory !== 'all' ? (
          <button
            type="button"
            onClick={handleClear}
            className="text-xs font-medium text-[#0F5C43] hover:underline"
          >
            Réinitialiser les filtres
          </button>
        ) : null}
      </div>

      {totalMatches === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="Aucun résultat correspondant"
            description="Aucun produit ni aucune boutique de démonstration ne correspond à votre recherche actuelle. Essayez un autre mot-clé ou réinitialisez les filtres."
          />
        </div>
      ) : (
        <div className="mt-8 space-y-12">
          <section aria-labelledby="search-products-heading">
            <h2
              id="search-products-heading"
              className="text-xl font-bold text-gray-900"
            >
              Produits ({products.length})
            </h2>
            {products.length > 0 ? (
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    store={storeMap.get(product.storeId)}
                    category={categoryMap.get(product.categorySlug)}
                  />
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-gray-500">
                Aucun produit ne correspond à cette requête.
              </p>
            )}
          </section>

          <section aria-labelledby="search-stores-heading">
            <h2
              id="search-stores-heading"
              className="text-xl font-bold text-gray-900"
            >
              Boutiques ({stores.length})
            </h2>
            {stores.length > 0 ? (
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {stores.map((store) => (
                  <StoreCard
                    key={store.id}
                    store={store}
                    mainCategory={categoryMap.get(store.mainCategorySlug)}
                    productCount={productCountByStore.get(store.id)}
                  />
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-gray-500">
                Aucune boutique ne correspond à cette requête.
              </p>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
