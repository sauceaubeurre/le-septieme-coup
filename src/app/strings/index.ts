import { en } from './en.ts';
import { fr } from './fr.ts';
import type { Strings } from './fr.ts';

export type Language = 'fr' | 'en';
export const STRINGS: Record<Language, Strings> = { fr, en };
export const pickLanguage = (preferred: string): Language => (preferred.toLowerCase().startsWith('fr') ? 'fr' : 'en');
export type { Strings };
