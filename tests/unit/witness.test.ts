// Les témoins des arbitrages du 30 décembre : ce qu'ils retirent ou font doit être exactement ce qui est dit.
import { describe, expect, it } from 'vitest';
import { fight } from '../../sim/fight.ts';
import { profile } from '../../sim/bots/profiles.ts';
import { tuningOf } from '../../sim/rows.ts';

const counts = (variant: string) => {
  const list = Array.from({ length: 12 }, (_, i) => fight(profile('novice'), i + 1, tuningOf(variant)));
  return list.reduce((a, r) => ({ tolls: a.tolls + r.m2.counts.tolls, raised: a.raised + r.m2.counts.raised }),
    { tolls: 0, raised: 0 });
};

describe('sans aucun pénitent', () => {
  it('ni ouverture, ni vague, ni relèvement : le combat le vérifie à chaque pas, et la cloche sonne encore', () => {
    const none = counts('noPenitentAll');
    expect(none.raised).toBe(0);
    expect(none.tolls).toBeGreaterThan(0);
  }, 120_000);
  it('l’ancienne variante, elle, en relève encore', () => {
    expect(counts('noPenitent').raised).toBeGreaterThan(0);
  }, 120_000);
});

describe('les témoins d’attente', () => {
  it('à cadence fixe, la ruée part bien souvent', () => {
    const dashes = fight(profile('beat60-0-Novice'), 3, tuningOf('base'));
    expect(dashes.seconds).toBeGreaterThan(20);
  });
});
