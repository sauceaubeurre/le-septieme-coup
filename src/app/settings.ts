// Préférences locales du joueur.
import { pickLanguage } from './strings/index.ts';
import type { Language } from './strings/index.ts';

export interface Settings {
  language: Language; muted: boolean; voice: boolean; shake: number; flashes: boolean; aimAssist: boolean;
}

const KEY = 'septieme-coup:settings';

export const loadSettings = (): Settings => {
  const base: Settings = {
    language: pickLanguage(navigator.language), muted: false, voice: true, shake: 1, flashes: true, aimAssist: true,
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
