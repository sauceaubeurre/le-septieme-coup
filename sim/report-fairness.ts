// Les coups reçus, rejoués un par un : ceux qu'on ne pouvait pas éviter, avec leur graine.
import { label, n, table } from './format.ts';
import type { Stats } from './summary.ts';

export const fairnessM2 = (all: readonly Stats[]): string => {
  const checked = all.filter((s) => s.fairness && s.row.group === 'ladder');
  if (!checked.length) return '';
  const rows = checked.map((s) => {
    const f = s.fairness!;
    return [label(s), String(f.hits), String(f.levels.reactive), String(f.swing),
      ...(['instant', 'early', 'none', 'unknown'] as const).map((k) => String(f.levels[k])), String(f.noDash)];
  });
  const total: Record<string, number> = {};
  const hits: Record<string, number> = {};
  for (const s of checked) {
    for (const [k, v] of Object.entries(s.fairness!.causes)) total[k] = (total[k] ?? 0) + v;
    for (const [k, v] of Object.entries(s.fairness!.by)) hits[k] = (hits[k] ?? 0) + v;
  }
  const who = table(['Auteur', 'Coups', 'Non évitables à 300 ms', '%'], Object.entries(hits).sort((a, b) => b[1] - a[1])
    .map(([k, v]) => [k, String(v), String(total[k] ?? 0), n((100 * (total[k] ?? 0)) / v, 2)]));
  const examples = checked.flatMap((s) => s.fairness!.examples.filter((e) => e.level !== 'reactive').slice(0, 6)
    .map((e) => `- ${s.row.bot}, graine ${e.seed}, pas ${e.step} : ${e.cause}, ${e.level}`));
  return `## Coups reçus, rejoués un par un\n\n${table(['Robot', 'Coups', 'Évitable à 300 ms', 'dont par la pelle seule',
    'À l’annonce même', 'En s’y prenant avant', 'Aucune sortie', 'Auteur inconnu', 'Ruée indisponible'], rows)}\n\n${who}\n\n${
    examples.join('\n')}`;
};
