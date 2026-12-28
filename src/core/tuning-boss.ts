// Le Prélat de fer (GDD § 9), ses attaques et ses trois phases.
import { deg, ms, perSecond } from './units.ts';

export interface BossSpec {
  radius: number; hp: number; speed: number; turn: number; stopAt: number;
  behindArc: number; behindRange: number; behindSteps: number;
  /** Hors de son dos, le compte redescend d'autant par pas au lieu de repartir de zéro. */
  behindDecay: number;
  nearRange: number; censerFrom: number; censerChance: number; meleeChance: number;
  farFrom: number; rest: number; restFar: number; recover: number; strike: number;
  tele: { sweep: number; charge: number; wave: number; censer: number; spin: number; chain: number };
  sweepRange: number; sweepHalf: number; spinRange: number;
  /** Au bout de ce délai de réaction, la volte et le balayage se recalent sur la ruée déjà partie. */
  recheck: number;
  charge: { speed: number; max: number; hit: number; wall: number; stunned: number; lead: number; leadPerPx: number };
  ring: { speed: number; max: number; half: number };
  censer: { radius: number; leads: readonly number[] };
  /** Part de vie restante sous laquelle commence chaque phase, et l'escorte de la deuxième. */
  second: number; third: number; escorts: number; escortRange: number;
  /** Part des dégâts que prend le Prélat tant que son escorte vit (1 : elle ne le protège pas). */
  guardShare: number;
  /** Phase 3 : le balayage devient « couronné » et crache des braises en rond (0 : balayage ordinaire). */
  burst: number; burstSpeed: number;
}

export const PRELATE: BossSpec = {
  radius: 44, hp: 3500, speed: perSecond(80), turn: perSecond(deg(70)), stopAt: 120,
  behindArc: deg(120), behindRange: 260, behindSteps: ms(1200), behindDecay: 0.25,
  nearRange: 230, censerFrom: 170, censerChance: 1 / 3, meleeChance: 0.7,
  farFrom: 200, rest: ms(1000), restFar: ms(300), recover: ms(500), strike: ms(83),
  tele: { sweep: ms(700), charge: ms(700), wave: ms(800), censer: ms(700), spin: ms(600), chain: ms(600) },
  sweepRange: 170, sweepHalf: deg(120), spinRange: 170, recheck: ms(300),
  charge: { speed: perSecond(520), max: 500, hit: 54, wall: 50, stunned: ms(1200), lead: 42, leadPerPx: 1 / 8.7 },
  ring: { speed: perSecond(300), max: 420, half: 14 },
  censer: { radius: 62, leads: [26, 42, 58] },
  second: 2 / 3, third: 1 / 3, escorts: 2, escortRange: 90, guardShare: 0.5, burst: 8, burstSpeed: perSecond(400),
};
