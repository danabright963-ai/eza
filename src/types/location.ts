export type CongoCity =
  | 'Brazzaville'
  | 'Pointe-Noire'
  | 'Dolisie'
  | 'Nkayi'
  | 'Ouesso'
  | 'Owando'
  | 'Oyo';

export interface PublicLocation {
  city: CongoCity;
  neighborhood: string;
  optionalAddress?: string;
}
