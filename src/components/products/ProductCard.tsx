import { AlertCircle, CheckCircle2, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatLocation, formatPriceXaf, getAvailabilityDisplay } from '../../lib/formatters';
import type { Category, Product, Store } from '../../types';
import { ProductMedia } from '../ui/ProductMedia';

interface ProductCardProps {
  product: Product;
  store?: Store;
  category?: Category;
}

export function ProductCard({ product, store, category }: ProductCardProps) {
  const availability = getAvailabilityDisplay(product.availability);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
      <Link
        to={`/product/${product.slug}`}
        className="block focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F5C43]"
      >
        <ProductMedia
          imageUrl={product.imageUrl}
          alt={product.imageAlt}
          fallbackIconName={product.fallbackIconName}
          fallbackLabel={category?.name}
        />
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-gray-500">
          <span className="truncate">{category?.name ?? 'Catalogue'}</span>
          <span
            className={`inline-flex shrink-0 items-center gap-1 font-medium ${availability.toneClass}`}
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

        <h3 className="mt-2 line-clamp-2 text-base font-semibold leading-snug text-gray-900">
          <Link
            to={`/product/${product.slug}`}
            className="hover:text-[#0F5C43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5C43]"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-2.5 font-display text-lg font-bold tracking-tight text-gray-900 tabular-nums">
          {formatPriceXaf(product.priceXaf)}
        </p>

        <div className="mt-auto border-t border-stone-100 pt-3.5 text-xs text-gray-600">
          {store ? (
            <>
              <Link
                to={`/store/${store.slug}`}
                className="block truncate font-medium text-gray-800 hover:text-[#0F5C43]"
              >
                {store.commercialName}
              </Link>
              <p className="mt-1 flex items-center gap-1.5 truncate text-gray-500">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-gray-400" aria-hidden="true" />
                <span className="truncate">{formatLocation(store.location)}</span>
              </p>
            </>
          ) : (
            <p className="text-gray-500">Boutique partenaire</p>
          )}
        </div>
      </div>
    </article>
  );
}
