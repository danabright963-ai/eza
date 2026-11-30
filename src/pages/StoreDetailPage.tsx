import { useMemo } from 'react';
import { ArrowLeft, MapPin } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ProductCard } from '../components/products/ProductCard';
import { DemoNotice } from '../components/ui/DemoNotice';
import { EmptyState } from '../components/ui/EmptyState';
import { StoreAvatar } from '../components/ui/StoreAvatar';
import {
  APPROVED_CATEGORIES,
  DEMO_PRODUCTS,
  DEMO_STORES,
} from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  buildCategoryMap,
  buildStoreMap,
  getProductsByStore,
  getStoreBySlug,
} from '../lib/catalog';
import { formatLocation } from '../lib/formatters';

export function StoreDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const store = getStoreBySlug(slug, DEMO_STORES);

  useDocumentTitle(
    store
      ? `${store.commercialName} — Vitrine EZA`
      : 'Boutique introuvable — EZA'
  );

  const storeMap = useMemo(() => buildStoreMap(DEMO_STORES), []);
  const categoryMap = useMemo(() => buildCategoryMap(APPROVED_CATEGORIES), []);

  if (!store) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <EmptyState
          title="Boutique introuvable"
          description="Cette vitrine n’existe pas dans le jeu de démonstration."
          actionLabel="Voir les boutiques"
          actionTo="/stores"
        />
      </div>
    );
  }

  const mainCategory = categoryMap.get(store.mainCategorySlug);
  const storeProducts = getProductsByStore(store.id, DEMO_PRODUCTS);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <Link
        to="/stores"
        className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Toutes les boutiques</span>
      </Link>

      <section className="mt-5 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <StoreAvatar
            logoUrl={store.logoUrl}
            commercialName={store.commercialName}
            monogram={store.monogram}
            accentTone={store.accentTone}
            size="lg"
          />
          <div className="flex-1">
            <p className="text-xs font-medium text-[#0F5C43]">
              Vitrine vendeur · {mainCategory?.name ?? 'Boutique'}
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              {store.commercialName}
            </h1>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-gray-600">
              <MapPin className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
              <span>{formatLocation(store.location)}</span>
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
              {store.description}
            </p>
          </div>
        </div>
      </section>

      <div className="mt-6">
        <DemoNotice message="Aperçu de vitrine de démonstration. Cette boutique est fictive et aucune commande ou inscription réelle n’est encore connectée." />
      </div>

      <section aria-labelledby="store-catalog-heading" className="mt-8">
        <h2
          id="store-catalog-heading"
          className="text-xl font-bold text-gray-900 sm:text-2xl"
        >
          Articles publiés ({storeProducts.length})
        </h2>

        {storeProducts.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {storeProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                store={storeMap.get(product.storeId)}
                category={categoryMap.get(product.categorySlug)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-5">
            <EmptyState
              title="Aucun article publié"
              description="Cette boutique de démonstration ne contient pas encore d’article."
              actionLabel="Retour aux boutiques"
              actionTo="/stores"
            />
          </div>
        )}
      </section>
    </div>
  );
}
