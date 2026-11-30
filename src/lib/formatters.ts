import type { ProductAvailability, PublicLocation } from '../types';

export function formatPriceXaf(amount: number): string {
  const formatted = new Intl.NumberFormat('fr-FR', {
    maximumFractionDigits: 0,
  }).format(amount);
  return `${formatted} FCFA`;
}

export function formatLocation(location: PublicLocation): string {
  return `${location.city} · ${location.neighborhood}`;
}

export interface AvailabilityDisplay {
  label: string;
  toneClass: string;
}

export function getAvailabilityDisplay(
  availability: ProductAvailability
): AvailabilityDisplay {
  switch (availability) {
    case 'in_stock':
      return {
        label: 'Disponible',
        toneClass: 'text-emerald-800',
      };
    case 'limited':
      return {
        label: 'Stock limité',
        toneClass: 'text-amber-800',
      };
    case 'on_order':
      return {
        label: 'Sur commande',
        toneClass: 'text-slate-700',
      };
    case 'out_of_stock':
      return {
        label: 'Indisponible',
        toneClass: 'text-rose-800',
      };
  }
}
