import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Category } from '../../types';
import { CategoryGrid } from '../categories/CategoryGrid';

interface CategoriesSectionProps {
  categories: readonly Category[];
  productCounts: ReadonlyMap<string, number>;
}

export function CategoriesSection({
  categories,
  productCounts,
}: CategoriesSectionProps) {
  return (
    <section aria-labelledby="categories-heading" className="py-12 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="categories-heading"
              className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl"
            >
              Catégories
            </h2>
            <p className="mt-1.5 text-sm text-gray-600 sm:text-base">
              Dix univers pour trouver rapidement les articles proposés par les
              boutiques.
            </p>
          </div>
          <Link
            to="/categories"
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[#0F5C43] whitespace-nowrap shrink-0 hover:text-[#0B4734]"
          >
            <span>Toutes les catégories</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-7">
          <CategoryGrid categories={categories} productCounts={productCounts} />
        </div>
      </div>
    </section>
  );
}
