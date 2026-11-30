import { useMemo } from 'react';
import {
  APPROVED_CATEGORIES,
  DEMO_PRODUCTS,
  DEMO_STORES,
} from '../data';
import { searchCatalog } from '../lib/search';
import type { CategorySlug } from '../types';

export function useCatalogSearch(
  query: string,
  selectedCategory: CategorySlug | 'all' = 'all'
) {
  return useMemo(() => {
    const baseResults = searchCatalog(
      query,
      DEMO_PRODUCTS,
      DEMO_STORES,
      APPROVED_CATEGORIES
    );

    const filteredProducts =
      selectedCategory === 'all'
        ? baseResults.products
        : baseResults.products.filter(
            (product) => product.categorySlug === selectedCategory
          );

    const filteredStores =
      selectedCategory === 'all'
        ? baseResults.stores
        : baseResults.stores.filter(
            (store) => store.mainCategorySlug === selectedCategory
          );

    return {
      query: baseResults.query,
      normalizedQuery: baseResults.normalizedQuery,
      products: filteredProducts,
      stores: filteredStores,
      totalMatches: filteredProducts.length + filteredStores.length,
    };
  }, [query, selectedCategory]);
}
