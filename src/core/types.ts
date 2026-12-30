// L'état complet d'un combat. Sérialisable en JSON : une partie se rejoue pas à pas.
export type Status = 'play' | 'won' | 'lost';
export type BallState = 'chamber' | 'out' | 'planted' | 'return';
export type EnemyKind = 'penitent' | 'shield' | 'duelist' | 'ringer' | 'thurifer' | 'prelate';
export type MinionKind = Exclude<EnemyKind, 'prelate'>;
export type Attack = 'thrust' | 'rush' | 'sweep' | 'spin' | 'charge' | 'wave' | 'censer' | 'toll' | 'ember' | 'burst';
export type Phase = 'walk' | 'tele' | 'act' | 'rec';

export interface Point { x: number; y: number }

export interface Alma extends Point {
  vx: number; vy: number; hp: number; aim: number;
  dash: number; dashX: number; dashY: number; dashCooldown: number;
  invuln: number; hurtInvuln: number; fireCooldown: number;
  fireHeld: boolean; dashBuffer: number; fireBuffer: number; recallBuffer: number; shovelBuffer: number;
  /** Frôlement : pas restants pendant lesquels on suit son double, qui n'aurait pas rué. */
  ghost: number; ghostX: number; ghostY: number; ghostVx: number; ghostVy: number; brushed: boolean;
}

export interface Ball extends Point {
  id: number; state: BallState; vx: number; vy: number; travelled: number;
  fromX: number; fromY: number; red: boolean;
  /** Touchée par l'encens : froide jusqu'à son retour dans le barillet. */
  doused: boolean;
  host: number; hostAngle: number; hostRise: number; order: number; hit: number[];
}

export interface Enemy extends Point {
  id: number; kind: EnemyKind; radius: number; shielded: boolean;
  /** Étirement de la silhouette touchable vers le haut de l'écran, en px au sol (silhouette.ts). */
  rise: number;
  facing: number; hp: number; maxHp: number;
  phase: Phase; time: number; duration: number; rest: number; attack: Attack; run: number;
  /** Durée de l'annonce telle qu'elle a été faite : les attentes ne l'allongent pas de plus d'une seconde. */
  base: number;
  stun: number; immune: number;
  notches: number; notchDamage: number; notchAge: number;
  sevenDone: boolean; sevenIn: number; sevenCooldown: number;
  open: number; behind: number;
  /** Sonneur et Thuriféraire : pas avant la prochaine cloche ou la prochaine braise. */
  cooldown: number;
  /** Thuriféraire : pas avant le prochain nuage jeté sur le plomb. */
  censing: number;
  /** Pénitent blindé d'escorte : le numéro du Prélat qu'il garde, sinon 0. */
  guard: number;
  /** Prélat : sa phase (1 à 3), les charges qui restent à enchaîner, et une charge imposée. */
  stage: number; chain: number; forced: boolean;
  /** Part des dégâts encaissée : le Prélat n'en prend que la moitié tant qu'un blindé le garde. */
  share: number;
  /** Repoussé par la pelle : déplacement par pas et pas restants. */
  pushX: number; pushY: number; pushed: number;
  /** Relevé par la cloche : pas avant d'être debout. */
  rising: number;
}

/** Un geste encore actif : sa visée, les pas qui restent, et ceux qu'il a déjà frappés. */
export interface Swinging { card: string; aim: number; left: number; hit: number[] }

export interface Salvo {
  time: number; balls: number[]; left: number; first: boolean; froze: boolean; best: number;
}

export interface Zone extends Point {
  r: number; time: number; delay: number;
  /** Pas pendant lesquels elle reste en l'air : l'annonce attend qu'on puisse en sortir. */
  hold: number;
}
export interface Ring extends Point { r: number }
/** Un nuage d'encens jeté sur le plomb : il tombe après `delay` pas et fume `life` pas. */
export interface Cloud extends Point { time: number; delay: number; life: number }
/** La braise du Thuriféraire. Renvoyée par la pelle, elle ne blesse plus qu'eux. */
export interface Ember extends Point { id: number; vx: number; vy: number; time: number; returned: boolean }
/** Ce qu'une carte retient : son délai, ses usages dans le combat, et sa jauge. */
export interface CardState { wait: number; uses: number; charge: number }

export interface GameState {
  step: number; clock: number; rng: number; status: Status;
  alma: Alma; balls: Ball[]; enemies: Enemy[]; salvo: Salvo | null; zones: Zone[]; rings: Ring[];
  embers: Ember[]; clouds: Cloud[]; graves: Point[]; cards: Record<string, CardState>;
  freeze: number; nextId: number; shots: number; wave: number; bossDown: boolean;
  swinging: Swinging | null;
  /** Effets de cartes déjà appliqués pendant ce pas : la chaîne est bornée. */
  effects: number;
}
