/**
 * Slalom — Game Engine
 *
 * Pseudo-3D lane surfer with math equation gates.
 * Handles: road projection, gate spawning, player movement,
 * crash physics, penalty recovery, scoring.
 */

import type { Equation, Gate, GateAnswer, GameState, Player } from '../types';
import { CONFIG } from '../types';
import { generateEquation } from './equations';
import { ParticleSystem } from './particles';

const WORDS = [
  'SLALOM', 'MATH', 'NEON', 'MOUNTAIN', 'SPEED', 'RIDER',
  'ZERO', 'GRAVITY', 'VECTOR', 'PULSE', 'PHOTON', 'WAVE'
];

export class SlalomEngine {
  // Game state
  phase: GameState['phase'] = 'start';
  score = 0;
  distance = 0;
  speed = 1.0;
  combo = 0;
  perfectCount = 0;
  crashCount = 0;
  maxSpeed = CONFIG.maxSpeed;
  baseSpeed = CONFIG.baseSpeed;

  // Player
  player: Player = { lane: 1, speed: 1, crashing: false, crashTimer: 0, recovering: false, recoveryEquation: null };
  targetLane = 1;  // for smooth lane transitions
  playerX = 0;     // visual x position (interpolated)

  // Gates
  currentEquation: Equation | null = null;
  gates: Gate[] = [];
  gateSpawnTimer = 0;
  gateSpawnInterval = 2.5; // seconds between gates
  difficulty = 1;
  gatesCleared = 0;

  // Penalty
  penaltyEquation: Equation | null = null;
  penaltyTimer = 0;

  // Screen shake
  shakes: { intensity: number; duration: number; timer: number }[] = [];

  // Road geometry
  width = 800;
  height = 600;
  vanX = 0;
  vanY = 0;
  bottomY = 0;
  roadLeft = 0;
  roadRight = 0;
  roadCenter = 0;
  laneWidth = 0;

  // Background animation
  bgOffset = 0;
  stars: { x: number; y: number; z: number; brightness: number }[] = [];

  // Word scroll on road
  roadWords: { text: string; x: number; z: number; speed: number }[] = [];

  // Particle system
  particles = new ParticleSystem();

  // Callback
  onUpdate?: () => void;

  init() {
    this.phase = 'playing';
    this.score = 0;
    this.distance = 0;
    this.speed = 1.0;
    this.combo = 0;
    this.perfectCount = 0;
    this.crashCount = 0;
    this.gatesCleared = 0;
    this.difficulty = 1;
    this.gateSpawnTimer = 1.0;
    this.gates = [];
    this.currentEquation = null;
    this.player = { lane: 1, speed: 1, crashing: false, crashTimer: 0, recovering: false, recoveryEquation: null };
    this.targetLane = 1;
    this.playerX = 0;
    this.penaltyEquation = null;
    this.shakes = [];
    this.bgOffset = 0;
    this.particles.clear();
    this.generateStars();
    this.spawnGate();
  }

  private generateStars() {
    this.stars = [];
    for (let i = 0; i < 100; i++) {
      this.stars.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height * 0.5,
        z: Math.random(),
        brightness: 0.3 + Math.random() * 0.7,
      });
    }
  }

  resize(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.vanX = width / 2;
    this.vanY = height * CONFIG.vanY;
    this.bottomY = height * CONFIG.bottomY;
    const roadW = width * CONFIG.roadWidth;
    this.roadLeft = (width - roadW) / 2;
    this.roadRight = this.roadLeft + roadW;
    this.roadCenter = width / 2;
    this.laneWidth = roadW / CONFIG.numLanes;
    this.generateStars();
  }

  /** Project road position: z=1 far (vanishing point), z=0 near (bottom) */
  project(z: number): { x: number; y: number; scale: number } {
    const t = 1 - z; // 0 = far, 1 = near
    const ease = t * t; // non-linear perspective
    return {
      x: this.vanX + (this.roadCenter - this.vanX) * ease,
      y: this.vanY + (this.bottomY - this.vanY) * ease,
      scale: ease,
    };
  }

  /** Lane center X at a given z */
  laneCenterX(lane: number, z: number): number {
    const t = 1 - z;
    const ease = t * t;
    const roadLeft = (this.width - this.width * CONFIG.roadWidth) / 2;
    const laneCx = roadLeft + this.laneWidth * (lane + 0.5);
    return this.vanX + (laneCx - this.vanX) * ease;
  }

  /** Lane width at a given z */
  laneWidthAt(z: number): number {
    const t = 1 - z;
    return this.laneWidth * t * t;
  }

  /** Move player left or right */
  movePlayer(direction: -1 | 1) {
    if (this.phase !== 'playing') return;
    if (this.player.crashing || this.player.recovering) return;
    const newLane = Math.max(0, Math.min(CONFIG.numLanes - 1, this.player.lane + direction));
    if (newLane !== this.player.lane) {
      this.player.lane = newLane;
    }
  }

  /** Spawn a new gate set */
  spawnGate() {
    if (this.phase !== 'playing') return;

    const eq = generateEquation(this.difficulty);
    this.currentEquation = eq;

    // Create a gate for each lane with its candidate answer
    this.gates = eq.candidates.map((answer, i) => ({
      laneIndex: i,
      answer,
      z: 1.0,
      alive: true,
      smashed: false,
    }));
  }

  /** Trigger a crash */
  doCrash() {
    this.player.crashing = true;
    this.player.crashTimer = 1.5;
    this.crashCount++;
    this.combo = 0;
    this.speed = Math.max(0.4, this.speed * 0.6);
    this.addShake(18, 0.8);

    // Crash particles
    this.particles.emitCrash(this.playerX, this.height * 0.85);

    // Generate penalty equation
    const penEq = generateEquation(Math.min(3, this.difficulty));
    this.penaltyEquation = penEq;

    // Mark all current gates as resolved
    for (const g of this.gates) {
      g.alive = false;
    }
  }

  /** Attempt penalty solve */
  solvePenalty(laneChosen: number): boolean {
    if (!this.penaltyEquation) return false;
    const correct = this.penaltyEquation.answer;
    const chosen = this.penaltyEquation.candidates[laneChosen];
    if (chosen.value === correct.value) {
      // Recover!
      this.player.crashing = false;
      this.player.recovering = true;
      this.speed = Math.min(this.maxSpeed, this.speed + 0.3);
      this.player.recovering = false;
      this.penaltyEquation = null;
      this.addShake(5, 0.3);
      this.particles.emitGateClear(this.playerX, this.height * 0.85);
      return true;
    }
    // Wrong again — keep crashing
    this.speed = Math.max(0.2, this.speed * 0.7);
    this.addShake(12, 0.5);

    // Generate new penalty equation at easier level
    const penEq = generateEquation(Math.max(1, this.difficulty - 1));
    this.penaltyEquation = penEq;
    return false;
  }

  /** Add screen shake */
  addShake(intensity: number, duration: number) {
    this.shakes.push({ intensity, duration, timer: 0 });
  }

  /** Update game state each frame */
  update(dt: number) {
    if (this.phase === 'start' || this.phase === 'gameover') return;
    const dtSec = Math.min(dt, 0.05);

    // Update particles
    this.particles.update(dtSec);

    // Distance
    this.distance += this.speed * 100 * dtSec;

    // Speed increases over time
    if (this.phase === 'playing' && !this.player.crashing) {
      this.speed = Math.min(this.maxSpeed, this.speed + CONFIG.speedIncrement * dtSec * 10);
      this.difficulty = Math.min(6, 1 + Math.floor(this.distance / 500));
    }

    // Background scroll
    this.bgOffset += this.speed * 2 * dtSec * 60;

    // Star parallax
    for (const star of this.stars) {
      star.y += this.speed * 0.5 * star.z * dtSec * 60;
      if (star.y > this.height * 0.5) {
        star.y = -5;
        star.x = Math.random() * this.width;
      }
    }

    // Player visual position (smooth lane transition)
    const targetX = this.laneCenterX(this.player.lane, 0);
    this.playerX += (targetX - this.playerX) * 0.15;

    // Crash timer
    if (this.player.crashing) {
      this.player.crashTimer -= dtSec;
      if (this.player.crashTimer <= 0) {
        this.player.crashing = false;
        this.player.recovering = true;
        // Auto-generate penalty
        const penEq = generateEquation(Math.max(1, this.difficulty - 1));
        this.penaltyEquation = penEq;
      }
    }

    // Move gates
    for (const gate of this.gates) {
      if (!gate.alive) continue;
      gate.z -= this.speed * CONFIG.baseSpeed * dtSec * 60;
    }

    // Remove passed gates, check for lane resolution
    for (const gate of this.gates) {
      if (!gate.alive) continue;
      if (gate.z <= 0) {
        gate.alive = false;
        // Check if player is in this lane
        if (gate.laneIndex === this.player.lane) {
          const eq = this.currentEquation;
          if (eq && gate.answer.value === eq.answer.value) {
            // Correct! Smash gate
            this.score += CONFIG.scorePerGate * Math.ceil(this.speed);
            this.combo++;
            this.gatesCleared++;
            this.addShake(4, 0.2);
            gate.smashed = true;
          } else {
            // Wrong gate - crash!
            this.doCrash();
          }
        }
        // If player is in a different lane when gate passes, nothing happens
        // (they avoided it)
      }
    }

    // Clean up gates
    this.gates = this.gates.filter(g => {
      if (g.smashed && g.z < -0.5) return false;
      if (!g.alive && g.z < -0.3) return false;
      return true;
    });

    // Spawn new gate set when current gates have passed
    const hasActiveGates = this.gates.some(g => g.alive && g.z > 0.1);
    if (!hasActiveGates && this.currentEquation && !this.player.crashing) {
      this.gateSpawnTimer -= dtSec;
      if (this.gateSpawnTimer <= 0) {
        this.spawnGate();
        this.gateSpawnInterval = Math.max(1.0, 2.5 - this.distance / 2000);
        this.gateSpawnTimer = this.gateSpawnInterval;
      }
    }

    // First gate
    if (!this.currentEquation && !this.player.crashing) {
      this.spawnGate();
      this.gateSpawnTimer = this.gateSpawnInterval;
    }

    // Screen shake decay
    for (const s of this.shakes) {
      s.timer += dtSec;
    }
    this.shakes = this.shakes.filter(s => s.timer < s.duration);

    // Road words
    if (Math.random() < 0.01) {
      this.roadWords.push({
        text: WORDS[Math.floor(Math.random() * WORDS.length)],
        x: this.roadLeft + Math.random() * (this.roadRight - this.roadLeft),
        z: 1 + Math.random() * 0.5,
        speed: 0.005 + Math.random() * 0.01,
      });
    }
    for (const w of this.roadWords) {
      w.z -= this.speed * w.speed * dtSec * 60;
    }
    this.roadWords = this.roadWords.filter(w => w.z > 0);

    // Game over if speed drops too low
    if (this.speed < 0.15) {
      this.phase = 'gameover';
    }

    if (this.onUpdate) this.onUpdate();
  }

  /** Get current shake offset */
  getShakeOffset(): { x: number; y: number } {
    let totalX = 0;
    let totalY = 0;
    for (const s of this.shakes) {
      const progress = s.timer / s.duration;
      const decay = 1 - progress;
      totalX += (Math.random() - 0.5) * s.intensity * decay * 2;
      totalY += (Math.random() - 0.5) * s.intensity * decay * 2;
    }
    return { x: totalX, y: totalY };
  }

  /** Check if game should end */
  checkGameOver() {
    if (this.speed < 0.15) {
      this.phase = 'gameover';
    }
  }
}
