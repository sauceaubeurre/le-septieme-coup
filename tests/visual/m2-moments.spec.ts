// Milestone 2, les moments : couronne qui part, frôlement, pelle, encensoir jeté, soin, phase, salve éteinte.
// Le moteur joue vraiment ; l'horloge de la page est arrêtée et avance image par image : reproductible.
import { expect, test } from '@playwright/test';
import type { GameState } from '../../src/core/index.ts';
import { begin, point, release, settle, until } from './m2-live.ts';
import { stageM2 } from './scenes-m2.ts';
import { GPU, run, shot, state, watch } from './support.ts';
import type { Watch } from './support.ts';

test.use(GPU);

/** Zéro erreur et aucune requête sortante, quel que soit le moment joué. */
let seen: Watch;
test.beforeEach(({ page }) => { seen = watch(page); });
test.afterEach(() => expect([seen.errors, seen.outside]).toEqual([[], []]));

for (const size of ['desk', 'phone'] as const) {
  test(`la couronne part, ${size}`, async ({ page }) => {
    await begin(page, size);
    await settle(page, { alma: [950, 420], balls: [], foes: [{ kind: 'prelate', x: 620, y: 360, stage: 3, facing: 0 }] });
    await release(page, [[0, 'burst', 42, 2]]);
    await until(page, (s) => s.embers.length > 0);
    await shot(page, `m2-${size}-gerbe-0ms`);
    await run(page, 100);
    await shot(page, `m2-${size}-gerbe-100ms`);
    await run(page, 250);
    await shot(page, `m2-${size}-gerbe-350ms`);
    expect((await state(page)).embers.length).toBe(8);
  });

  test(`frôlement, ${size}`, async ({ page }) => {
    await begin(page, size);
    // Deux clous déjà plantés : à barre pleine, le frôlement n'ébranle rien.
    await settle(page, { alma: [590, 360], hp: 3, foes: [{ kind: 'penitent', x: 650, y: 360 }], balls: [] });
    await release(page, [[0, 'thrust', 30, 3]]);
    await point(page, size, 900, 360);
    await page.keyboard.down('KeyS');
    await page.keyboard.press('Space');
    await until(page, (s) => (s.cards['nails']?.charge ?? 0) > 0);
    await page.keyboard.up('KeyS');
    await run(page, 33);
    await shot(page, `m2-${size}-frolement`);
    await run(page, 120);
    await shot(page, `m2-${size}-frolement-150ms`);
  });

  test(`pelle, puis pelle trop tôt, ${size}`, async ({ page }) => {
    await begin(page, size);
    // Deux ennemis de part et d'autre de la visée : la braise renvoyée passe entre eux, on la voit filer.
    await settle(page, {
      alma: [500, 400], balls: [],
      foes: [{ kind: 'penitent', x: 575, y: 452 }, { kind: 'shield', x: 570, y: 340 }, { kind: 'penitent', x: 700, y: 300 }],
    });
    await point(page, size, 900, 400);
    await release(page);
    await stageM2(page, { embers: [[545, 400, Math.PI]] });
    await page.keyboard.press('KeyE');
    await run(page, 33);
    await shot(page, `m2-${size}-pelle-33ms`);
    await run(page, 67);
    await shot(page, `m2-${size}-pelle-100ms`);
    expect((await state(page)).embers.some((e) => e.returned)).toBe(true);
    await run(page, 400);
    await page.keyboard.press('KeyE');
    await run(page, 33);
    await shot(page, `m2-${size}-pelle-seche`);
  });

  test(`encensoir jeté et cloche qui soigne, ${size}`, async ({ page }) => {
    await begin(page, size);
    await settle(page, {
      alma: [200, 420], foes: [{ kind: 'thurifer', x: 960, y: 520, censing: 3, cooldown: 900 }],
      balls: [{ x: 500, y: 250 }, { x: 540, y: 270 }, { x: 520, y: 300 }],
    });
    await release(page);
    await until(page, (s) => s.clouds.length > 0);
    await run(page, 260);
    await shot(page, `m2-${size}-jet`);
    await run(page, 700);
    await shot(page, `m2-${size}-jet-tombe`);
    await settle(page, {
      foes: [{ kind: 'prelate', x: 840, y: 360, hp: 2400 }, { kind: 'ringer', x: 430, y: 260 }],
      clouds: [], graves: [[520, 500], [620, 560], [470, 560]],
    });
    await page.evaluate(() => {
      const [boss] = (window.septieme!.state() as GameState).enemies;
      boss!.maxHp = 3500;
    });
    // Seul le Sonneur est libéré : le Prélat reste une cible.
    await page.evaluate(() => {
      const s = window.septieme!.state() as GameState;
      Object.assign(s.enemies[1]!, { stun: 0, attack: 'toll', phase: 'tele', duration: 48, time: 46 });
    });
    await until(page, (s) => s.enemies.length > 2);
    await run(page, 250);
    await shot(page, `m2-${size}-soin-250ms`);
    await run(page, 500);
    await shot(page, `m2-${size}-soin-750ms`);
  });

  test(`phase et escorte, salve éteinte, ${size}`, async ({ page }) => {
    await begin(page, size);
    await settle(page, { alma: [300, 420], balls: [], foes: [{ kind: 'prelate', x: 800, y: 360 }] });
    await page.evaluate(() => {
      const e = (window.septieme!.state() as GameState).enemies[0]!;
      Object.assign(e, { maxHp: 3500, hp: 2300 });
    });
    await release(page);
    await until(page, (s) => s.enemies.length > 1);
    await run(page, 180);
    await shot(page, `m2-${size}-phase`);
    await settle(page, {
      alma: [240, 420], foes: [],
      balls: [
        { x: 1100, y: 160, lead: 'doused' }, { x: 1150, y: 250, lead: 'doused' }, { x: 1180, y: 360, lead: 'cold' },
        { x: 1180, y: 460, lead: 'cold' }, { x: 1150, y: 580 }, { x: 1100, y: 660 },
      ],
    });
    await page.mouse.down({ button: 'right' });
    await run(page, 100);
    await page.mouse.up({ button: 'right' });
    await run(page, 250);
    await shot(page, `m2-${size}-salve`);
  });
}
