import type { Category, CategorySlug, Product, Store } from '../types';

export function buildStoreMap(stores: readonly Store[]): Map<string, Store> {
  return new Map(stores.map((store) => [store.id, store]));
}

export function buildCategoryMap(
  categories: readonly Category[]
): Map<CategorySlug, Category> {
  return new Map(categories.map((category) => [category.slug, category]));
}

export function getRecentProducts(
  products: readonly Product[],
  limit = 4
): Product[] {
  return [...products]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, limit);
}

/**
 * Supports both administrator-curated ('manual') and automatic ('auto')
 * selections while keeping future backend replacement straightforward.
 */
export function getFeaturedProducts(
  products: readonly Product[],
  limit = 4
): Product[] {
  const featured = products.filter((product) => product.isFeatured);
  return [...featured]
    .sort((a, b) => {
      if (a.recommendationSource === b.recommendationSource) {
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      }
      return a.recommendationSource === 'manual' ? -1 : 1;
    })
    .slice(0, limit);
}

export function getStoreProductCount(
  storeId: string,
  products: readonly Product[]
): number {
  return products.reduce(
    (count, product) => (product.storeId === storeId ? count + 1 : count),
    0
  );
}

export function getCategoryProductCount(
  categorySlug: CategorySlug,
  products: readonly Product[]
): number {
  return products.reduce(
    (count, product) =>
      product.categorySlug === categorySlug ? count + 1 : count,
    0
  );
}

export function getStoreBySlug(
  slug: string | undefined,
  stores: readonly Store[]
): Store | undefined {
  if (!slug) return undefined;
  return stores.find((store) => store.slug === slug);
}

export function getProductBySlug(
  slug: string | undefined,
  products: readonly Product[]
): Product | undefined {
  if (!slug) return undefined;
  return products.find((product) => product.slug === slug);
}

export function getCategoryBySlug(
  slug: string | undefined,
  categories: readonly Category[]
): Category | undefined {
  if (!slug) return undefined;
  return categories.find((category) => category.slug === slug);
}

export function getProductsByCategory(
  categorySlug: CategorySlug,
  products: readonly Product[]
): Product[] {
  return products.filter((product) => product.categorySlug === categorySlug);
}

export function getProductsByStore(
  storeId: string,
  products: readonly Product[]
): Product[] {
  return products.filter((product) => product.storeId === storeId);
}
