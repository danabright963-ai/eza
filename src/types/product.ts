import type { CategoryIconName, CategorySlug } from './category';

export type ProductAvailability =
  | 'in_stock'
  | 'limited'
  | 'on_order'
  | 'out_of_stock';

export type RecommendationSource = 'manual' | 'auto';

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  priceXaf: number;
  categorySlug: CategorySlug;
  storeId: string;
  imageUrl?: string;
  imageAlt: string;
  fallbackIconName: CategoryIconName;
  availability: ProductAvailability;
  createdAt: string;
  isFeatured: boolean;
  recommendationSource?: RecommendationSource;
  isDemoData: true;
}
