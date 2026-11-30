import type { Category } from '../types';

export const APPROVED_CATEGORIES: readonly Category[] = [
  {
    id: 'cat-1',
    slug: 'mode-et-vetements',
    name: 'Mode et vêtements',
    shortDescription: 'Tenues du quotidien, créations locales, chaussures et textiles.',
    iconName: 'Shirt',
  },
  {
    id: 'cat-2',
    slug: 'telephones-et-accessoires',
    name: 'Téléphones et accessoires',
    shortDescription: 'Smartphones, chargeurs, coques, écouteurs et câbles.',
    iconName: 'Smartphone',
  },
  {
    id: 'cat-3',
    slug: 'informatique-et-electronique',
    name: 'Informatique et électronique',
    shortDescription: 'Ordinateurs, périphériques, audio et équipements connectés.',
    iconName: 'Laptop',
  },
  {
    id: 'cat-4',
    slug: 'maison-et-decoration',
    name: 'Maison et décoration',
    shortDescription: 'Luminaires, mobilier, linge de maison et objets décoratifs.',
    iconName: 'Sofa',
  },
  {
    id: 'cat-5',
    slug: 'beaute-et-soins',
    name: 'Beauté et soins',
    shortDescription: 'Soins du corps, huiles végétales, cosmétiques et parfumerie.',
    iconName: 'Droplets',
  },
  {
    id: 'cat-6',
    slug: 'alimentation-et-boissons',
    name: 'Alimentation et boissons',
    shortDescription: 'Produits du terroir, cafés, épices, boissons et épicerie.',
    iconName: 'ShoppingBasket',
  },
  {
    id: 'cat-7',
    slug: 'bebe-et-enfants',
    name: 'Bébé et enfants',
    shortDescription: 'Vêtements enfants, puériculture, jouets et essentiels.',
    iconName: 'Baby',
  },
  {
    id: 'cat-8',
    slug: 'sports-et-loisirs',
    name: 'Sports et loisirs',
    shortDescription: 'Équipements sportifs, tenues d’entraînement et détente.',
    iconName: 'Dumbbell',
  },
  {
    id: 'cat-9',
    slug: 'automobile-et-accessoires',
    name: 'Automobile et accessoires',
    shortDescription: 'Entretien auto, pièces courantes et accessoires de conduite.',
    iconName: 'Car',
  },
  {
    id: 'cat-10',
    slug: 'autres-produits',
    name: 'Autres produits',
    shortDescription: 'Articles divers, papeterie, fournitures et trouvailles locales.',
    iconName: 'Package',
  },
] as const;
