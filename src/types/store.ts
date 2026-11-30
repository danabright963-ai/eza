import type { CategorySlug } from './category';
import type { PublicLocation } from './location';

export type StoreAccentTone = 'emerald' | 'slate' | 'amber' | 'stone' | 'indigo' | 'teal';

export interface Store {
  id: string;
  slug: string;
  commercialName: string;
  description: string;
  mainCategorySlug: CategorySlug;
  location: PublicLocation;
  logoUrl?: string;
  monogram: string;
  accentTone: StoreAccentTone;
  isDemoData: true;
}
