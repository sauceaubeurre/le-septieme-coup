// Milestone 2, le témoin : retirer une sorte d'ennemi, la pelle, les clous ou une part des phases.
import type { GameState, MinionKind, Tuning } from '../src/core/index.ts';

export interface Variant {
  id: string; label: string; apply: (t: Tuning) => void;
  /** Ce qu'aucun réglage ne permet : corriger l'état entre deux pas, sans toucher au moteur. */
  patch?: (s: GameState) => void;
}

/** Remplace une sorte dans l'entrée et les vagues ; sans remplaçant, on la retire. */
const waves = (from: MinionKind, to?: MinionKind) => (t: Tuning): void => {
  const swap = (list: readonly MinionKind[]): MinionKind[] => list.flatMap((k) => (k !== from ? [k] : to ? [to] : []));
  t.waves.opening = swap(t.waves.opening);
  t.waves.list = t.waves.list.map(swap);
};

const without = (id: string) => (t: Tuning): void => { t.cards = t.cards.filter((c) => c.id !== id); };

const boss = (change: (e: GameState['enemies'][number]) => void) => (s: GameState): void => {
  const e = s.enemies.find((x) => x.kind === 'prelate');
  if (e) change(e);
};

export const M2_VARIANTS: readonly Variant[] = [
  { id: 'noPenitent', label: 'Sans pénitents dans les vagues', apply: waves('penitent') },
  { id: 'noPenitentAll', label: 'Sans aucun pénitent', apply: (t) => { waves('penitent')(t); t.rules.penitents = false; } },
  { id: 'noShield', label: 'Sans blindés (vagues et escorte)', apply: (t) => { waves('shield')(t); t.boss.escorts = 0; } },
  { id: 'shieldSwap', label: 'Blindés des vagues en pénitents', apply: waves('shield', 'penitent') },
  { id: 'noDuelist', label: 'Sans duellistes', apply: waves('duelist') },
  { id: 'duelistSwap', label: 'Duellistes en pénitents', apply: waves('duelist', 'penitent') },
  { id: 'noRinger', label: 'Sans Sonneur', apply: waves('ringer') },
  { id: 'ringerSwap', label: 'Sonneur en pénitent', apply: (t) => { t.waves.ringers = 0; } },
  { id: 'noThurifer', label: 'Sans Thuriféraire', apply: waves('thurifer') },
  { id: 'thuriferSwap', label: 'Thuriféraire en pénitent', apply: (t) => { t.waves.thurifers = 0; } },
  { id: 'noChill', label: 'Encens sans effet', apply: (t) => { t.thurifer.chill = 0; } },
  { id: 'noToss', label: 'Thuriféraire sans braise', apply: (t) => { t.thurifer.range = 0; } },
  { id: 'noShovel', label: 'Sans pelle', apply: without('shovel') },
  { id: 'noReflectDamage', label: 'Braise renvoyée sans dégâts', apply: (t) => { t.thurifer.backDamage = 0; } },
  { id: 'noNails', label: 'Sans clous (frôlement sans soin)', apply: without('nails') },
  { id: 'noPhases', label: 'Sans phases', apply: (t) => { t.boss.second = 0; t.boss.third = 0; } },
  { id: 'noEscorts', label: 'Phases sans escorte', apply: (t) => { t.boss.escorts = 0; } },
  { id: 'noChain', label: 'Phases sans charges enchaînées', apply: () => {}, patch: boss((e) => { e.chain = 0; }) },
  { id: 'noOpen', label: 'Phase 3 sans armure ouverte', apply: () => {}, patch: boss((e) => { if (e.open > 1e4) e.open = 0; }) },
  { id: 'noGuardShare', label: 'Escorte qui ne protège pas', apply: (t) => { t.boss.guardShare = 1; } },
  { id: 'noBurst', label: 'Sans gerbe', apply: (t) => { t.boss.burst = 0; } },
  { id: 'noHeal', label: 'Cloche sans soin', apply: (t) => { t.ringer.heal = 0; } },
  { id: 'noCloud', label: 'Sans nuage jeté', apply: (t) => { t.thurifer.cloud.every = 0; } },
  { id: 'noLeaves', label: 'Train qui ne repart pas', apply: (t) => { t.waves.leaves = 0; } },
];
