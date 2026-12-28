// Préférences locales du joueur.
import type { Cues } from '../audio/contracts.ts';
import { pickLanguage } from './strings/index.ts';
import type { Language } from './strings/index.ts';

export interface Settings {
  language: Language; muted: boolean; voice: boolean; shake: number; flashes: boolean; aimAssist: boolean;
  /** La comparaison A/B des annonces (F1). */
  cues: Cues;
}

const KEY = 'septieme-coup:settings';

export const loadSettings = (): Settings => {
  const base: Settings = {
    language: pickLanguage(navigator.language), muted: false, voice: true, shake: 1, flashes: true, aimAssist: true, cues: 'steam',
  };
  try {
    return { ...base, ...(JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Settings>) };
  } catch {
    return base;
  }
};

export const saveSettings = (s: Settings): void => {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    // Stockage refusé : on joue sans mémoire.
  }
};
