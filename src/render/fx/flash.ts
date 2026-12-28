// Les éclairs : 80 ms au plus, trois par seconde au plus, aucun si le joueur n'en veut pas.
export const createFlashGate = (allowed: () => boolean) => {
  const stamps: number[] = [];
  return {
    /** Vrai si un éclair peut partir à cet instant (en secondes). */
    take(now: number): boolean {
      if (!allowed()) return false;
      while (stamps.length && now - stamps[0]! >= 1) stamps.shift();
      if (stamps.length >= 3) return false;
      stamps.push(now);
      return true;
    },
    reset(): void { stamps.length = 0; },
  };
};

/** Préférence système : ni secousse, ni éclair. */
export const createCalm = () => {
  const query = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  return (): boolean => query?.matches ?? false;
};
