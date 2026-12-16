import { DierNieuw } from '../pages/dier-nieuw/dier-nieuw';

export type Soort = 'hond' | 'kat' | 'konijn';

export interface Dier {
  id: number;
  naam: string;
  soort: Soort;
  leeftijd: number; // in jaar
  geplaatst: boolean; // al een nieuwe thuis gevonden
  beschrijving: string;
  chip: string; // chipnummer, 15 cijfers
  opgenomenOp: string; // ISO-datum, '2026-03-14'
  adoptiekost: number; // in euro
  kenmerken?: string[];
}

export interface NieuwDier {
  naam: string;
  soort: Soort;
  leeftijd: number;
  beschrijving: string;
  kenmerken: string[];
}
