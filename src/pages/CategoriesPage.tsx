import { useMemo } from 'react';
import { CategoryGrid } from '../components/categories/CategoryGrid';
import { APPROVED_CATEGORIES, DEMO_PRODUCTS } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { getCategoryProductCount } from '../lib/catalog';

export function CategoriesPage() {
  useDocumentTitle('Catégories — EZA');

  const productCountByCategory = useMemo(() => {
    const map = new Map<string, number>();
    for (const category of APPROVED_CATEGORIES) {
      map.set(
        category.slug,
        getCategoryProductCount(category.slug, DEMO_PRODUCTS)
      );
    }
    return map;
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Toutes les catégories
        </h1>
        <p className="mt-2 text-sm text-gray-600 sm:text-base">
          Les dix catégories officielles disponibles sur Eza pour classer les
          produits et les boutiques.
        </p>
      </div>

      <div className="mt-8">
        <CategoryGrid
          categories={APPROVED_CATEGORIES}
          productCounts={productCountByCategory}
        />
      </div>
    </div>
  );
}
