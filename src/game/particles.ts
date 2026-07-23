/**
 * Slalom — Particle System
 * Smooth particle effects for crashes, combos, and gate clears
 */

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  decay: number;
}

export class ParticleSystem {
  particles: Particle[] = [];
  private pool: Particle[] = [];

  private getParticle(): Particle {
    if (this.pool.length > 0) {
      return this.pool.pop()!;
    }
    return { x: 0, y: 0, vx: 0, vy: 0, life: 0, maxLife: 0, color: '', size: 0, decay: 0 };
  }

  private releaseParticle(p: Particle) {
    this.pool.push(p);
  }

  /** Emit burst of particles */
  emit(x: number, y: number, count: number, color: string, options?: {
    speed?: number;
    size?: number;
    life?: number;
    spread?: number;
    gravity?: number;
  }) {
    const speed = options?.speed || 200;
    const baseSize = options?.size || 4;
    const life = options?.life || 0.8;
    const spread = options?.spread || Math.PI * 2;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * spread - spread / 2;
      const vel = speed * (0.5 + Math.random() * 0.5);
      const p = this.getParticle();
      p.x = x;
      p.y = y;
      p.vx = Math.cos(angle) * vel;
      p.vy = Math.sin(angle) * vel;
      p.life = life * (0.5 + Math.random() * 0.5);
      p.maxLife = p.life;
      p.color = color;
      p.size = baseSize * (0.5 + Math.random());
      p.decay = options?.gravity || 0;
      this.particles.push(p);
    }
  }

  /** Emit trail particles */
  emitTrail(x: number, y: number, color: string) {
    const p = this.getParticle();
    p.x = x + (Math.random() - 0.5) * 10;
    p.y = y;
    p.vx = (Math.random() - 0.5) * 20;
    p.vy = -50 - Math.random() * 50;
    p.life = 0.4;
    p.maxLife = 0.4;
    p.color = color;
    p.size = 2 + Math.random() * 2;
    p.decay = 0;
    this.particles.push(p);
  }

  /** Emit combo particles */
  emitCombo(x: number, y: number, combo: number) {
    const colors = ['#00FFF0', '#00FF7F', '#FFD700', '#FF0040'];
    const color = colors[Math.min(combo - 2, colors.length - 1)];
    this.emit(x, y, 10 + combo * 5, color, {
      speed: 150 + combo * 30,
      size: 3 + combo,
      life: 0.6 + combo * 0.1,
    });
  }

  /** Emit crash explosion */
  emitCrash(x: number, y: number) {
    this.emit(x, y, 40, '#FF0040', {
      speed: 300,
      size: 6,
      life: 1.0,
      gravity: 400,
    });
    // Sparks
    this.emit(x, y, 20, '#FFAA00', {
      speed: 400,
      size: 2,
      life: 0.5,
      gravity: 600,
    });
  }

  /** Emit gate clear */
  emitGateClear(x: number, y: number) {
    this.emit(x, y, 25, '#00FF7F', {
      speed: 200,
      size: 4,
      life: 0.7,
    });
    // Upward sparkle
    this.emit(x, y - 20, 15, '#00FFF0', {
      speed: 100,
      size: 3,
      life: 0.8,
    });
  }

  /** Update all particles */
  update(dt: number) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += p.decay * dt; // gravity
      p.life -= dt;

      if (p.life <= 0) {
        this.releaseParticle(p);
        this.particles.splice(i, 1);
      }
    }
  }

  /** Draw all particles */
  draw(ctx: CanvasRenderingContext2D) {
    for (const p of this.particles) {
      const alpha = p.life / p.maxLife;
      const size = p.size * (0.5 + alpha * 0.5);
      
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 10;
      
      ctx.beginPath();
      ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
  }

  /** Clear all particles */
  clear() {
    for (const p of this.particles) {
      this.releaseParticle(p);
    }
    this.particles.length = 0;
  }
}
