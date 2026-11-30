import { Link } from 'react-router-dom';
import type { Category } from '../../types';
import { CategoryIcon } from '../ui/CategoryIcon';

interface CategoryGridProps {
  categories: readonly Category[];
  productCounts?: ReadonlyMap<string, number>;
}

export function CategoryGrid({ categories, productCounts }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
      {categories.map((category) => {
        const count = productCounts?.get(category.slug);
        return (
          <Link
            key={category.id}
            to={`/categories/${category.slug}`}
            className="group flex min-h-24 flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5C43]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-100 text-gray-700 transition-colors group-hover:bg-[#EEF6F3] group-hover:text-[#0F5C43]">
              <CategoryIcon name={category.iconName} className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="mt-3">
              <h3 className="text-sm font-semibold leading-snug text-gray-900 group-hover:text-[#0F5C43]">
                {category.name}
              </h3>
              {typeof count === 'number' && count > 0 ? (
                <p className="mt-1 text-xs text-gray-500 tabular-nums">
                  {count} {count > 1 ? 'articles' : 'article'}
                </p>
              ) : null}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
