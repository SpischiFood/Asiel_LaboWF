import { DierNieuw } from '../pages/dier-nieuw/dier-nieuw';

export const SOORTEN = ['hond', 'kat', 'konijn'] as const;

export type Soort = (typeof SOORTEN)[number];

export interface Dier {
  id: string;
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
