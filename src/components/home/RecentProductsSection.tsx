import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Category, CategorySlug, Product, Store } from '../../types';
import { ProductCard } from '../products/ProductCard';

interface RecentProductsSectionProps {
  products: readonly Product[];
  storeMap: ReadonlyMap<string, Store>;
  categoryMap: ReadonlyMap<CategorySlug, Category>;
}

export function RecentProductsSection({
  products,
  storeMap,
  categoryMap,
}: RecentProductsSectionProps) {
  return (
    <section
      aria-labelledby="recent-products-heading"
      className="border-t border-stone-200 bg-white py-12 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="recent-products-heading"
              className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl"
            >
              Produits récemment ajoutés
            </h2>
            <p className="mt-1.5 text-sm text-gray-600 sm:text-base">
              Aperçu de démonstration des derniers articles publiés en FCFA.
            </p>
          </div>
          <Link
            to="/search"
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[#0F5C43] whitespace-nowrap shrink-0 hover:text-[#0B4734]"
          >
            <span>Parcourir le catalogue</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              store={storeMap.get(product.storeId)}
              category={categoryMap.get(product.categorySlug)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
