// L'état complet d'un combat. Sérialisable en JSON : une partie se rejoue pas à pas.
export type Status = 'play' | 'won' | 'lost';
export type BallState = 'chamber' | 'out' | 'planted' | 'return';
export type EnemyKind = 'penitent' | 'shield' | 'duelist' | 'prelate';
export type Attack = 'thrust' | 'rush' | 'sweep' | 'spin' | 'charge' | 'wave' | 'censer';
export type Phase = 'walk' | 'tele' | 'act' | 'rec';

export interface Point { x: number; y: number }

export interface Alma extends Point {
  vx: number; vy: number; hp: number; aim: number;
  dash: number; dashX: number; dashY: number; dashCooldown: number;
  invuln: number; hurtInvuln: number; fireCooldown: number;
  fireHeld: boolean; dashBuffer: number; fireBuffer: number; recallBuffer: number;
}

export interface Ball extends Point {
  id: number; state: BallState; vx: number; vy: number; travelled: number;
  fromX: number; fromY: number; red: boolean;
  host: number; hostAngle: number; order: number; hit: number[];
}

export interface Enemy extends Point {
  id: number; kind: EnemyKind; radius: number; shielded: boolean;
  facing: number; hp: number; maxHp: number;
  phase: Phase; time: number; duration: number; rest: number; attack: Attack; run: number;
  stun: number; immune: number;
  notches: number; notchDamage: number; notchAge: number;
  sevenDone: boolean; sevenIn: number; sevenCooldown: number;
  open: number; behind: number;
}

export interface Salvo {
  time: number; balls: number[]; left: number; first: boolean; froze: boolean; best: number;
  targetX: number; targetY: number;
}

export interface Zone extends Point { r: number; time: number; delay: number }
export interface Ring extends Point { r: number }

export interface GameState {
  step: number; clock: number; rng: number; status: Status;
  alma: Alma; balls: Ball[]; enemies: Enemy[]; salvo: Salvo | null; zones: Zone[]; rings: Ring[];
  freeze: number; nextId: number; shots: number; wave: number; bossDown: boolean;
}
