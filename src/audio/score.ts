// La partition : chaque ligne du journal trouve son son. Elle ne décide d'aucune règle.
import type { GameEvent } from '../core/index.ts';
import type { Cues } from './contracts.ts';
import type { Graph } from './graph.ts';
import { createDangerSounds } from './sounds-danger.ts';
import { createFightSounds } from './sounds-fight.ts';
import { createFoeSounds } from './sounds-foes.ts';
import { createGestureSounds } from './sounds-gesture.ts';
import { createGuardSounds } from './sounds-guard.ts';
import { createMomentSounds } from './sounds-moments.ts';
import { createRecallSounds } from './sounds-recall.ts';
import { createTrainSounds } from './sounds-train.ts';
import type { Voices } from './voices.ts';
import { createWarnings } from './warnings.ts';
import type { Cue } from './watch.ts';
import { whisper } from './whisper.ts';

/** Le milieu du quai, en px de jeu : sert à placer les sons de gauche à droite. */
const CENTRE = 640;
const panOf = (x: number): number => Math.max(-1, Math.min(1, (x - CENTRE) / CENTRE)) * 0.7;

export const createScore = (graph: Graph, voices: Voices, speaks: () => boolean, cues: () => Cues) => {
  const recall = createRecallSounds(voices);
  const fight = createFightSounds(voices);
  const danger = createDangerSounds(voices, cues);
  const moments = createMomentSounds(voices);
  const foes = createFoeSounds(voices);
  const gesture = createGestureSounds(voices);
  const guard = createGuardSounds(voices);
  const train = createTrainSounds(voices);
  /** Le plus haut cran atteint pendant la salve : lui seul fait monter la note. */
  let best = 0;

  const warnings = createWarnings();

  const score = (e: GameEvent, clock: number): void => {
    const pan = 'x' in e ? panOf(e.x) : 0;
    switch (e.type) {
      case 'shot': fight.shot(pan); break;
      case 'dryFire': fight.dry(); break;
      case 'plant': fight.plant(e.where, pan); break;
      case 'dash': fight.dash(); break;
      case 'hurt': fight.hurt(); break;
      case 'kill':
        fight.kill(pan);
        foes.fall(e.kind, pan);
        break;
      case 'splash': fight.splash(pan); break;
      case 'recall': best = 0; recall.release(); break;
      case 'launch': recall.launch(pan, e.index); break;
      case 'back': recall.clac(pan); break;
      case 'hit': {
        const armoured = e.kind === 'shield' || e.kind === 'prelate';
        if (e.notches > best) {
          best = e.notches;
          recall.metal(best - 1);
        } else if (armoured && e.side === 'front') recall.clank(pan);
        else recall.tick(pan);
        break;
      }
      // La sixième note sonne, puis tout se tait 100 ms avant le grave.
      case 'sixth': graph.hush(graph.ctx.currentTime + 0.028, 0.096); break;
      case 'seventh':
        moments.seventh();
        if (speaks()) whisper(voices);
        break;
      case 'salvoEnd': best = 0; break;
      case 'telegraph': {
        if (e.attack === 'toll') { foes.toll(pan); break; }
        const c = warnings.announce(e.enemy, e.attack, e.steps, clock, pan);
        danger.telegraph(e.attack, c.seconds, pan, c.tag);
        break;
      }
      case 'wait': {
        const c = warnings.wait(e.enemy, e.steps, clock);
        if (!c || c.attack === 'toll') break;
        voices.cut(c.tag);
        danger.telegraph(c.attack, c.seconds, c.pan, c.tag, true);
        break;
      }
      case 'strike': if (e.attack === 'toll') foes.knell(pan); else danger.strike(e.attack, pan); break;
      case 'spawn':
        if (e.kind === 'prelate') danger.entrance();
        else if (e.raised) foes.raise(pan);
        break;
      case 'phase': foes.phase(pan); break;
      case 'chill': foes.chill(pan); break;
      case 'cloud': foes.cloud(pan, e.steps / 60); break;
      case 'mend': guard.mend(pan); break;
      case 'departing': train.departing(); break;
      case 'departed': train.departed(); break;
      case 'gestureDry': gesture.dry(); break;
      case 'swing': gesture.swing(); break;
      case 'shove': gesture.shove(pan); break;
      case 'reflect': gesture.reflect(pan); break;
      case 'burn': gesture.burn(pan); break;
      case 'nearMiss': gesture.graze(); break;
      case 'loosen': gesture.loosen(e.charge); break;
      case 'heal': gesture.heal(); break;
      case 'whistle': moments.whistle(); break;
      case 'won': moments.won(); break;
      case 'lost': moments.lost(); break;
      default: break;
    }
  };
  /** Ce que la veille a repéré dans l'état (watch.ts). `x` : l'abscisse du Prélat. */
  const cue = (name: Cue, x: number): void => {
    if (name === 'ready') gesture.ready();
    else if (name === 'toot') train.toot();
    else guard[name](panOf(x));
  };
  return { score, cue };};
