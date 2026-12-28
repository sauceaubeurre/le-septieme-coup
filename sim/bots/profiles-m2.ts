// Milestone 2 : les façons paresseuses avec les nouveaux outils, les failles nouvelles, et les témoins
// qui retirent une compétence à « correct » pour mesurer ce qu'elle vaut.
import { AVERAGE, of } from './profile.ts';
import type { Profile } from './profile.ts';

/** Une seule idée chacun. Aucun ne doit atteindre « correct ». */
export const LAZY: readonly Profile[] = [
  of('shovelOnly', 'pelle seule, va au contact', { mode: 'melee', mute: true, shovel: true }),
  of('shovelFlee', 'pelle seule, en fuyant', { mode: 'kite', mute: true, shovel: true }),
  of('kiteShovel', 'à reculons, tir et pelle', { mode: 'kite', shovel: true }),
  of('stillShovel', 'sur place, tir et pelle', { mode: 'still', shovel: true }),
  of('circleShovel', 'ronde et pelle', { shovel: true }),
  of('spinShovel', 'rafale en tournant et pelle', { spam: true, shovel: true }),
  of('dashSpam', 'esquive sans arrêt', { dashSpam: true }),
  of('dashSpamShovel', 'esquive sans arrêt et pelle', { dashSpam: true, shovel: true }),
];

/** « Correct » avec une habitude en plus : si elle le fait gagner nettement plus, c'est une faille. */
export const TRICKS: readonly Profile[] = [
  of('dashPlace', 'correct, rue sans arrêt', { ...AVERAGE, dashSpam: true }),
  of('grazer', 'correct, frôle au lieu de marcher', { ...AVERAGE, grazer: true }),
  of('matador', 'matador, dos au mur', { ...AVERAGE, mode: 'wall', prey: [] }),
];

/** « Correct » à qui manque une compétence du Milestone 2. */
export const WITNESSES: readonly Profile[] = [
  of('noSwing', 'correct sans pelle', { ...AVERAGE, shovel: false }),
  of('noHunt', 'correct, ignore Sonneur et Thuriféraire', { ...AVERAGE, prey: ['guard'] }),
  of('nearPrey', 'correct, les vise s’ils sont plus près que le Prélat', { ...AVERAGE, preyNearer: true }),
  of('noRinger', 'correct, ignore le Sonneur', { ...AVERAGE, prey: ['guard', 'thurifer'] }),
  of('noThurifer', 'correct, ignore le Thuriféraire', { ...AVERAGE, prey: ['guard', 'ringer'] }),
  of('noReheat', 'correct, attend son plomb éteint', { ...AVERAGE, reheat: false }),
  of('noEmbers', 'correct, ne voit pas les braises', { ...AVERAGE, embers: false }),
  of('noGuard', 'correct, ignore l’escorte', { ...AVERAGE, prey: ['ringer', 'thurifer'] }),
  of('cloudRecall', 'correct, rappelle devant le nuage', { ...AVERAGE, cloudRecall: true }),
  of('noSidestep', 'correct, ne s’écarte pas des braises de la couronne', { ...AVERAGE, sidestep: false }),
  of('ringerFirst', 'correct, le Sonneur avant l’escorte', { ...AVERAGE, prey: ['ringer', 'guard', 'thurifer'] }),
];
