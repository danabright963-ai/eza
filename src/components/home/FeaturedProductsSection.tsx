import type { Category, CategorySlug, Product, Store } from '../../types';
import { ProductCard } from '../products/ProductCard';
import { DemoNotice } from '../ui/DemoNotice';

interface FeaturedProductsSectionProps {
  products: readonly Product[];
  storeMap: ReadonlyMap<string, Store>;
  categoryMap: ReadonlyMap<CategorySlug, Category>;
}

export function FeaturedProductsSection({
  products,
  storeMap,
  categoryMap,
}: FeaturedProductsSectionProps) {
  return (
    <section
      aria-labelledby="featured-products-heading"
      className="border-t border-stone-200 bg-white py-12 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="featured-products-heading"
              className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl"
            >
              Sélection Eza
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-gray-600 sm:text-base">
              Articles mis en avant pour illustrer la sélection éditoriale et
              automatique prévue sur la plateforme.
            </p>
          </div>
        </div>

        <div className="mt-5">
          <DemoNotice message="Données de démonstration : les boutiques et articles affichés ci-dessous sont fictifs et servent uniquement à présenter l’interface publique d’Eza." />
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
