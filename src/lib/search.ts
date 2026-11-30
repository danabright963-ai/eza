import type { Category, Product, Store } from '../types';

/**
 * Normalizes user text for case-insensitive, diacritic-insensitive,
 * and whitespace-tolerant matching.
 */
export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[-_']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface CatalogSearchResults {
  query: string;
  normalizedQuery: string;
  products: Product[];
  stores: Store[];
}

export function searchCatalog(
  rawQuery: string,
  products: readonly Product[],
  stores: readonly Store[],
  categories: readonly Category[]
): CatalogSearchResults {
  const normalizedQuery = normalizeSearchText(rawQuery);
  if (!normalizedQuery) {
    return {
      query: rawQuery,
      normalizedQuery: '',
      products: [...products],
      stores: [...stores],
    };
  }

  const terms = normalizedQuery.split(' ').filter(Boolean);
  const storeMap = new Map(stores.map((store) => [store.id, store]));
  const categoryMap = new Map(categories.map((cat) => [cat.slug, cat]));

  const matchedProducts = products.filter((product) => {
    const store = storeMap.get(product.storeId);
    const category = categoryMap.get(product.categorySlug);

    const searchableFields = [
      product.name,
      category?.name ?? '',
      store?.commercialName ?? '',
      store?.location.city ?? '',
      store?.location.neighborhood ?? '',
    ]
      .map(normalizeSearchText)
      .join(' ');

    return terms.every((term) => searchableFields.includes(term));
  });

  const matchedStores = stores.filter((store) => {
    const mainCategory = categoryMap.get(store.mainCategorySlug);
    const searchableFields = [
      store.commercialName,
      mainCategory?.name ?? '',
      store.location.city,
      store.location.neighborhood,
    ]
      .map(normalizeSearchText)
      .join(' ');

    return terms.every((term) => searchableFields.includes(term));
  });

  return {
    query: rawQuery,
    normalizedQuery,
    products: matchedProducts,
    stores: matchedStores,
  };
}
