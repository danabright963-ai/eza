export type CategorySlug =
  | 'mode-et-vetements'
  | 'telephones-et-accessoires'
  | 'informatique-et-electronique'
  | 'maison-et-decoration'
  | 'beaute-et-soins'
  | 'alimentation-et-boissons'
  | 'bebe-et-enfants'
  | 'sports-et-loisirs'
  | 'automobile-et-accessoires'
  | 'autres-produits';

export type CategoryIconName =
  | 'Shirt'
  | 'Smartphone'
  | 'Laptop'
  | 'Sofa'
  | 'Droplets'
  | 'ShoppingBasket'
  | 'Baby'
  | 'Dumbbell'
  | 'Car'
  | 'Package';

export interface Category {
  id: string;
  slug: CategorySlug;
  name: string;
  shortDescription: string;
  iconName: CategoryIconName;
}
