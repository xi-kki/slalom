/** A gate candidate answer — can be integer, fraction, or negative */
export interface GateAnswer {
  display: string;     // "5", "-3", "½", "2/3"
  value: number;       // Numeric value for comparison
}

export interface Equation {
  display: string;     // "2x + 4 = 14"
  answer: GateAnswer;  // The correct answer
  candidates: GateAnswer[];  // All lane options (includes correct)
  difficulty: number;   // 1-6
}

export interface Gate {
  laneIndex: number;
  answer: GateAnswer;
  z: number;           // Distance from player (0 = at player, 1 = far)
  alive: boolean;
  smashed: boolean;
}

export interface Player {
  lane: number;         // 0, 1, 2 (3 lanes)
  speed: number;        // Current speed multiplier
  crashing: boolean;
  crashTimer: number;
  recovering: boolean;
  recoveryEquation: Equation | null;
}

export type GamePhase = 'start' | 'playing' | 'crashed' | 'recovering' | 'gameover';

export interface GameState {
  phase: GamePhase;
  score: number;
  distance: number;
  speed: number;
  baseSpeed: number;
  maxSpeed: number;
  player: Player;
  currentEquation: Equation | null;
  gates: Gate[];
  nextGateZ: number;
  combo: number;
  perfectCount: number;
  crashCount: number;
  shakes: { intensity: number; duration: number; timer: number }[];
}

export const CONFIG = {
  numLanes: 3,
  laneWidth: 0.22,         // fraction of screen width per lane
  roadWidth: 0.75,         // fraction of screen width for road
  vanY: 0.35,              // vanishing point Y (fraction from top)
  bottomY: 0.95,           // road bottom Y
  baseSpeed: 0.008,        // gate approach per frame at speed=1
  speedIncrement: 0.001,   // speed increase per second
  maxSpeed: 3.5,
  gateSpawnDistance: 1.8,  // z distance to spawn gates
  gatePassDistance: 0.05,  // z distance when gate reaches player
  crashPenalty: 0.4,
  recoverySpeed: 1.5,
  perfectBonus: 200,
  scorePerGate: 100,
  colors: {
    road: '#0a0a1a',
    laneLine: 'rgba(0, 255, 240, 0.3)',
    laneLineBright: 'rgba(0, 255, 240, 0.7)',
    player: '#00FFF0',
    gateGood: '#00FF7F',
    gateBad: '#FF0040',
    gateWrong: '#FF0040',
    textGlow: '#00FFF0',
    crash: '#FF0040',
    bg: '#000005',
  }
};
