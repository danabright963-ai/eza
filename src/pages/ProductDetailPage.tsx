import { useMemo } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Store as StoreIcon,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { DemoNotice } from '../components/ui/DemoNotice';
import { EmptyState } from '../components/ui/EmptyState';
import { ProductMedia } from '../components/ui/ProductMedia';
import {
  APPROVED_CATEGORIES,
  DEMO_PRODUCTS,
  DEMO_STORES,
} from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  buildCategoryMap,
  buildStoreMap,
  getProductBySlug,
} from '../lib/catalog';
import {
  formatLocation,
  formatPriceXaf,
  getAvailabilityDisplay,
} from '../lib/formatters';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug, DEMO_PRODUCTS);

  useDocumentTitle(
    product ? `${product.name} — EZA` : 'Produit introuvable — EZA'
  );

  const storeMap = useMemo(() => buildStoreMap(DEMO_STORES), []);
  const categoryMap = useMemo(() => buildCategoryMap(APPROVED_CATEGORIES), []);

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <EmptyState
          title="Produit introuvable"
          description="Cet article ne figure pas dans le catalogue de démonstration."
          actionLabel="Retour à l’accueil"
          actionTo="/"
        />
      </div>
    );
  }

  const store = storeMap.get(product.storeId);
  const category = categoryMap.get(product.categorySlug);
  const availability = getAvailabilityDisplay(product.availability);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <Link
        to="/"
        className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Retour à la découverte</span>
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
            <ProductMedia
              imageUrl={product.imageUrl}
              alt={product.imageAlt}
              fallbackIconName={product.fallbackIconName}
              fallbackLabel={category?.name}
            />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-7">
            <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
              {category ? (
                <Link
                  to={`/categories/${category.slug}`}
                  className="font-medium text-[#0F5C43] hover:underline"
                >
                  {category.name}
                </Link>
              ) : null}
              <span aria-hidden="true">·</span>
              <span
                className={`inline-flex items-center gap-1 font-medium ${availability.toneClass}`}
              >
                {product.availability === 'in_stock' ? (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : product.availability === 'on_order' ? (
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{availability.label}</span>
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-gray-900">
              {product.name}
            </h1>

            <p className="mt-4 font-display text-3xl font-bold tracking-tight text-gray-900 tabular-nums">
              {formatPriceXaf(product.priceXaf)}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              {product.description}
            </p>

            {store ? (
              <div className="mt-6 border-t border-stone-200 pt-5">
                <p className="text-xs font-medium text-gray-500">
                  Vendu par
                </p>
                <Link
                  to={`/store/${store.slug}`}
                  className="mt-1.5 inline-flex items-center gap-2 text-base font-semibold text-gray-900 hover:text-[#0F5C43]"
                >
                  <StoreIcon className="h-4 w-4 text-gray-500" aria-hidden="true" />
                  <span>{store.commercialName}</span>
                </Link>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-600">
                  <MapPin className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
                  <span>{formatLocation(store.location)}</span>
                </p>
              </div>
            ) : null}

            <div className="mt-6 border-t border-stone-200 pt-5">
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="flex min-h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-stone-200 bg-stone-100 px-5 py-3 text-sm font-medium text-stone-500"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Commander sur WhatsApp (bientôt disponible)</span>
              </button>
              <p className="mt-2.5 text-xs leading-relaxed text-gray-500">
                Sur Eza, les commandes sont initiées directement auprès du
                vendeur via WhatsApp, sans panier ni compte acheteur. Cette
                action sera active lorsque les boutiques réelles seront
                connectées.
              </p>
            </div>
          </div>

          <div className="mt-4">
            <DemoNotice message="Fiche produit de démonstration. Aucun numéro de téléphone personnel n’est exposé." />
          </div>
        </div>
      </div>
    </div>
  );
}
