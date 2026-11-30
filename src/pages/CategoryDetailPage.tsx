import { useMemo } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ProductCard } from '../components/products/ProductCard';
import { CategoryIcon } from '../components/ui/CategoryIcon';
import { DemoNotice } from '../components/ui/DemoNotice';
import { EmptyState } from '../components/ui/EmptyState';
import {
  APPROVED_CATEGORIES,
  DEMO_PRODUCTS,
  DEMO_STORES,
} from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  buildCategoryMap,
  buildStoreMap,
  getCategoryBySlug,
  getProductsByCategory,
} from '../lib/catalog';

export function CategoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = getCategoryBySlug(slug, APPROVED_CATEGORIES);

  useDocumentTitle(
    category ? `${category.name} — EZA` : 'Catégorie introuvable — EZA'
  );

  const storeMap = useMemo(() => buildStoreMap(DEMO_STORES), []);
  const categoryMap = useMemo(() => buildCategoryMap(APPROVED_CATEGORIES), []);

  if (!category) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <EmptyState
          title="Catégorie introuvable"
          description="Cette catégorie ne figure pas dans la nomenclature Eza."
          actionLabel="Voir toutes les catégories"
          actionTo="/categories"
        />
      </div>
    );
  }

  const products = getProductsByCategory(category.slug, DEMO_PRODUCTS);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <Link
        to="/categories"
        className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Toutes les catégories</span>
      </Link>

      <div className="mt-5 flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-stone-200 bg-white text-[#0F5C43]">
          <CategoryIcon name={category.iconName} className="h-6 w-6" aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            {category.name}
          </h1>
          <p className="mt-1.5 text-sm text-gray-600 sm:text-base">
            {category.shortDescription}
          </p>
        </div>
      </div>

      <div className="mt-6">
        <DemoNotice message="Cette vue présente uniquement les articles de démonstration rattachés à cette catégorie." />
      </div>

      <div className="mt-8">
        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
          <EmptyState
            title="Aucun article de démonstration dans cette catégorie"
            description="Cette catégorie officielle est prête à accueillir les publications des vendeurs lors de l’ouverture des inscriptions."
            actionLabel="Explorer tout le catalogue"
            actionTo="/search"
          />
        )}
      </div>
    </div>
  );
}
