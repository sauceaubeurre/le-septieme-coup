// Les scènes à photographier pour le Milestone 2.
import type { FoeM2, SceneM2 } from './scenes-m2.ts';

/** Un de chaque, au repos en haut, puis en pleine annonce en bas. */
export const LINEUP: SceneM2 = {
  alma: [110, 420],
  foes: [
    { kind: 'prelate', x: 1150, y: 360, stage: 2 },
    ...(['penitent', 'shield', 'duelist', 'ringer', 'thurifer'] as const).map((kind, i): FoeM2 =>
      ({ kind, x: 300 + i * 150, y: 200 })),
    { kind: 'shield', x: 1050, y: 200, guard: true },
    { kind: 'penitent', x: 300, y: 560, attack: 'thrust' },
    { kind: 'shield', x: 450, y: 560, attack: 'thrust' },
    { kind: 'duelist', x: 600, y: 560, attack: 'rush' },
    { kind: 'ringer', x: 750, y: 560, attack: 'toll' },
    { kind: 'thurifer', x: 900, y: 560, attack: 'ember' },
  ],
  balls: [],
};

const toAlma = (x: number, y: number): number => Math.atan2(420 - y, 230 - x);

/** 28 ennemis des cinq sortes : Prélat au dernier tiers et son escorte, cloche, deux encensoirs. */
export const CROWD5: SceneM2 = {
  alma: [230, 420],
  foes: [
    { kind: 'prelate', x: 700, y: 330, facing: toAlma(700, 330), stage: 3, attack: 'burst', progress: 0.6 },
    { kind: 'shield', x: 600, y: 245, guard: true },
    { kind: 'shield', x: 610, y: 430, guard: true },
    { kind: 'ringer', x: 1070, y: 170, attack: 'toll', progress: 0.6 },
    { kind: 'thurifer', x: 960, y: 500, attack: 'ember', progress: 0.6 },
    { kind: 'thurifer', x: 430, y: 150 },
    ...Array.from({ length: 22 }, (_, i): FoeM2 => {
      const kind = (['penitent', 'shield', 'penitent', 'duelist'] as const)[i % 4]!;
      const x = 450 + (i % 8) * 102 + (i % 2) * 18;
      const y = [80, 575, 665][Math.floor(i / 8)]!;
      const attack = i === 0 || i === 10 ? 'thrust' : i === 19 ? 'rush' : undefined;
      return { kind, x: Math.min(x, 1240), y, ...(attack ? { attack } : {}) };
    }),
  ],
  balls: [
    { x: 1230, y: 250 }, { x: 1230, y: 330 }, { x: 1230, y: 430, lead: 'cold' }, { x: 1150, y: 40, lead: 'cold' },
    { x: 240, y: 40, lead: 'doused' }, { x: 900, y: 690, lead: 'doused' },
  ],
};

export const CROWD5_EXTRAS: SceneM2 = {
  clouds: [[1230, 330, 70], [320, 190, 12]],
  embers: [[480, 395, Math.PI], [560, 520, 3.6], [870, 250, 2.9, true]],
  graves: [[880, 180], [930, 210], [1000, 620], [520, 640], [380, 610]],
};

/** Alma dans l'arc, devant lui. */
export const crowned = (attack: 'sweep' | 'burst', progress: number): SceneM2 => ({
  alma: [520, 440],
  foes: [{ kind: 'prelate', x: 660, y: 360, stage: 3, attack, progress }],
  balls: [],
});

/** Rouge, froide qui rougira, éteinte : deux de chaque, côte à côte. */
export const LEAD: SceneM2 = {
  alma: [240, 480],
  foes: [],
  balls: [
    { x: 520, y: 300 }, { x: 600, y: 300, lead: 'cold' }, { x: 680, y: 300, lead: 'doused' },
    { x: 860, y: 420 }, { x: 940, y: 420, lead: 'cold' }, { x: 1020, y: 420, lead: 'doused' },
  ],
};

export const ESCORT: SceneM2 = {
  alma: [280, 400],
  foes: [
    { kind: 'prelate', x: 760, y: 360, stage: 2 },
    { kind: 'shield', x: 690, y: 235, guard: true },
    { kind: 'shield', x: 830, y: 490, guard: true },
    { kind: 'penitent', x: 560, y: 560 }, { kind: 'duelist', x: 1020, y: 200 }, { kind: 'penitent', x: 1000, y: 520 },
  ],
  balls: [{ x: 1230, y: 120 }, { x: 1230, y: 600 }, { x: 40, y: 80, lead: 'cold' }],
};

export const CLOUDS: SceneM2 = {
  alma: [200, 420],
  foes: [{ kind: 'thurifer', x: 1050, y: 560 }, { kind: 'penitent', x: 700, y: 250 }, { kind: 'shield', x: 620, y: 560 }],
  balls: [
    { x: 640, y: 240, lead: 'doused' }, { x: 700, y: 280, lead: 'doused' }, { x: 660, y: 300 },
    { x: 1000, y: 200 }, { x: 1040, y: 230 }, { x: 980, y: 250, lead: 'cold' },
  ],
};
