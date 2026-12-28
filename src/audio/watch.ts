// Ce que le son suit d'un pas à l'autre dans l'état : la pelle redevenue prête, le départ du train,
// l'escorte du Prélat. Il ne fait que repérer ; la partition joue.
import type { GameEvent, GameState } from '../core/index.ts';

export type Cue = 'ready' | 'toot' | 'don' | 'snap' | 'unshackle' | 'tinkle';
export interface Seen {
  cues: Cue[];
  /** Avancement du départ du train (0 à 1), ou null s'il reste à quai. */
  going: number | null;
  /** L'abscisse du Prélat, pour placer ses chaînes de gauche à droite. */
  x: number;
}

/** Pas restants avant le départ où le sifflet rappelle : 10 s et 5 s. */
const TOOTS = [600, 300] as const;

export const createWatch = () => {
  let wait = 0;
  let clock = 0;
  let departAt = 0;
  let warning = 1;
  let guards = new Set<number>();
  return (events: readonly GameEvent[], state: GameState): Seen => {
    const cues: Cue[] = [];
    // Une nouvelle partie : rien de la précédente ne doit sonner.
    if (state.clock < clock) { wait = 0; departAt = 0; guards = new Set(); }
    const playing = state.status === 'play';

    const left = state.cards?.['shovel']?.wait ?? 0;
    if (wait > 0 && left === 0 && state.clock >= clock && playing) cues.push('ready');
    wait = left;

    for (const e of events) if (e.type === 'departing') [departAt, warning] = [state.clock + e.steps, e.steps];
    const rolling = departAt > 0 && !state.bossDown && playing;
    if (rolling && TOOTS.some((at) => departAt - clock > at && departAt - state.clock <= at)) cues.push('toot');
    clock = state.clock;

    const now = new Set(state.enemies.filter((e) => e.guard > 0 && e.hp > 0).map((e) => e.id));
    if ([...now].some((id) => !guards.has(id))) cues.push('don');
    if ([...guards].some((id) => !now.has(id))) cues.push(now.size ? 'snap' : 'unshackle');
    guards = now;

    const boss = state.enemies.find((e) => e.kind === 'prelate');
    if (boss && boss.share < 1 && events.some((e) => e.type === 'hit' && e.enemy === boss.id)) cues.push('tinkle');

    return { cues, going: rolling ? 1 - Math.max(0, departAt - state.clock) / warning : null, x: boss?.x ?? 640 };
  };
};
