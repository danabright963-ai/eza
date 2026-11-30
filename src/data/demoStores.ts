import type { Store } from '../types';

export const DEMO_STORES: readonly Store[] = [
  {
    id: 'store-demo-1',
    slug: 'atelier-kongo-textile',
    commercialName: 'Atelier Kongo Textile',
    description:
      'Boutique de démonstration présentant des pièces de prêt-à-porter et surchemises en coton imprimé.',
    mainCategorySlug: 'mode-et-vetements',
    location: {
      city: 'Brazzaville',
      neighborhood: 'Bacongo',
    },
    monogram: 'AK',
    accentTone: 'indigo',
    isDemoData: true,
  },
  {
    id: 'store-demo-2',
    slug: 'congo-mobilite-tech',
    commercialName: 'Congo Mobilité Tech',
    description:
      'Boutique de démonstration dédiée aux smartphones, écouteurs sans fil et accessoires informatiques.',
    mainCategorySlug: 'telephones-et-accessoires',
    location: {
      city: 'Brazzaville',
      neighborhood: 'Poto-Poto',
    },
    monogram: 'CM',
    accentTone: 'slate',
    isDemoData: true,
  },
  {
    id: 'store-demo-3',
    slug: 'maison-alima-deco',
    commercialName: 'Maison Alima Déco',
    description:
      'Boutique de démonstration pour luminaires, céramiques et objets de décoration intérieure.',
    mainCategorySlug: 'maison-et-decoration',
    location: {
      city: 'Pointe-Noire',
      neighborhood: 'Lumumba',
    },
    monogram: 'MA',
    accentTone: 'amber',
    isDemoData: true,
  },
  {
    id: 'store-demo-4',
    slug: 'herbier-du-mayombe',
    commercialName: 'Herbier du Mayombe',
    description:
      'Boutique de démonstration consacrée aux huiles botaniques, baumes de karité et soins naturels.',
    mainCategorySlug: 'beaute-et-soins',
    location: {
      city: 'Pointe-Noire',
      neighborhood: 'Mpita',
    },
    monogram: 'HM',
    accentTone: 'emerald',
    isDemoData: true,
  },
  {
    id: 'store-demo-5',
    slug: 'torrefaction-pool',
    commercialName: 'Torréfaction du Pool',
    description:
      'Boutique de démonstration proposant cafés torréfiés, infusions locales et produits d’épicerie fine.',
    mainCategorySlug: 'alimentation-et-boissons',
    location: {
      city: 'Brazzaville',
      neighborhood: 'Moungali',
    },
    monogram: 'TP',
    accentTone: 'stone',
    isDemoData: true,
  },
  {
    id: 'store-demo-6',
    slug: 'espace-bureau-ouenze',
    commercialName: 'Espace Bureau Ouenzé',
    description:
      'Boutique de démonstration orientée équipements informatiques, périphériques et accessoires de travail.',
    mainCategorySlug: 'informatique-et-electronique',
    location: {
      city: 'Brazzaville',
      neighborhood: 'Ouenzé',
    },
    monogram: 'EB',
    accentTone: 'teal',
    isDemoData: true,
  },
] as const;
