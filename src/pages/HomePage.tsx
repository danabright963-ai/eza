import { useMemo } from 'react';
import { CategoriesSection } from '../components/home/CategoriesSection';
import { FeaturedProductsSection } from '../components/home/FeaturedProductsSection';
import { HeroSection } from '../components/home/HeroSection';
import { RecentProductsSection } from '../components/home/RecentProductsSection';
import { SellerInvitationSection } from '../components/home/SellerInvitationSection';
import { StoresToDiscoverSection } from '../components/home/StoresToDiscoverSection';
import {
  APPROVED_CATEGORIES,
  DEMO_PRODUCTS,
  DEMO_STORES,
} from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  buildCategoryMap,
  buildStoreMap,
  getCategoryProductCount,
  getFeaturedProducts,
  getRecentProducts,
  getStoreProductCount,
} from '../lib/catalog';

export function HomePage() {
  useDocumentTitle('EZA — Découvrir produits et boutiques en République du Congo');

  const storeMap = useMemo(() => buildStoreMap(DEMO_STORES), []);
  const categoryMap = useMemo(() => buildCategoryMap(APPROVED_CATEGORIES), []);

  const recentProducts = useMemo(
    () => getRecentProducts(DEMO_PRODUCTS, 4),
    []
  );
  const featuredProducts = useMemo(
    () => getFeaturedProducts(DEMO_PRODUCTS, 4),
    []
  );

  const productCountByStore = useMemo(() => {
    const map = new Map<string, number>();
    for (const store of DEMO_STORES) {
      map.set(store.id, getStoreProductCount(store.id, DEMO_PRODUCTS));
    }
    return map;
  }, []);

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
    <>
      <HeroSection />
      <CategoriesSection
        categories={APPROVED_CATEGORIES}
        productCounts={productCountByCategory}
      />
      <RecentProductsSection
        products={recentProducts}
        storeMap={storeMap}
        categoryMap={categoryMap}
      />
      <StoresToDiscoverSection
        stores={DEMO_STORES}
        categoryMap={categoryMap}
        productCountByStore={productCountByStore}
      />
      <FeaturedProductsSection
        products={featuredProducts}
        storeMap={storeMap}
        categoryMap={categoryMap}
      />
      <SellerInvitationSection />
    </>
  );
}
