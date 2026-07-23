import { useEffect, useRef, useCallback } from 'react';
import { SlalomEngine } from '../game/engine';
import { CONFIG } from '../types';

interface GameCanvasProps {
  engine: SlalomEngine;
}

export default function GameCanvas({ engine }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<number>(0);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const { width, height } = canvas;
    const shake = engine.getShakeOffset();

    // Clear once
    ctx.fillStyle = CONFIG.colors.bg;
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    ctx.translate(shake.x, shake.y);

    // Draw stars (optimized - batch similar draws)
    ctx.fillStyle = 'rgba(0, 255, 240, 0.5)';
    for (const star of engine.stars) {
      const alpha = star.brightness * (1 - star.z * 0.5);
      ctx.globalAlpha = alpha;
      ctx.fillRect(star.x, star.y, 2, 2);
    }
    ctx.globalAlpha = 1;

    // Draw road
    drawRoad(ctx, engine);

    // Draw road words (limit to 5 for performance)
    let wordCount = 0;
    for (const word of engine.roadWords) {
      if (wordCount++ > 5) break;
      const proj = engine.project(word.z);
      const alpha = Math.max(0, 1 - word.z) * 0.3;
      ctx.fillStyle = `rgba(0, 255, 240, ${alpha})`;
      ctx.font = `${12 * proj.scale}px JetBrains Mono`;
      ctx.textAlign = 'center';
      ctx.fillText(word.text, word.x, proj.y);
    }

    // Draw gates
    for (const gate of engine.gates) {
      if (gate.z < 0 || gate.z > 1) continue;
      drawGate(ctx, engine, gate);
    }

    // Draw player
    drawPlayer(ctx, engine);

    // Draw particles (on top)
    engine.particles.draw(ctx);

    ctx.restore();

    frameRef.current = requestAnimationFrame(draw);
  }, [engine]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set canvas size with device pixel ratio for crisp rendering
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2); // Cap at 2x for performance
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.scale(dpr, dpr);
      engine.resize(window.innerWidth, window.innerHeight);
    };
    
    resize();
    window.addEventListener('resize', resize);

    frameRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [engine, draw]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full touch-none"
      style={{ touchAction: 'none' }}
    />
  );
}

function drawRoad(ctx: CanvasRenderingContext2D, engine: SlalomEngine) {
  const { width, height, vanX, vanY, bottomY, roadLeft, roadRight, laneWidth } = engine;

  // Road surface gradient
  const gradient = ctx.createLinearGradient(0, vanY, 0, bottomY);
  gradient.addColorStop(0, '#0a0a1a');
  gradient.addColorStop(1, '#050510');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.moveTo(vanX, vanY);
  ctx.lineTo(roadLeft, bottomY);
  ctx.lineTo(roadRight, bottomY);
  ctx.closePath();
  ctx.fill();

  // Road edges (neon lines)
  ctx.strokeStyle = CONFIG.colors.laneLineBright;
  ctx.lineWidth = 2;
  ctx.shadowColor = CONFIG.colors.player;
  ctx.shadowBlur = 10;

  ctx.beginPath();
  ctx.moveTo(vanX, vanY);
  ctx.lineTo(roadLeft, bottomY);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(vanX, vanY);
  ctx.lineTo(roadRight, bottomY);
  ctx.stroke();

  ctx.shadowBlur = 0;

  // Lane dividers
  ctx.strokeStyle = CONFIG.colors.laneLine;
  ctx.lineWidth = 1;
  ctx.setLineDash([20, 20]);

  for (let i = 1; i < CONFIG.numLanes; i++) {
    const laneX = roadLeft + (laneWidth * i);
    ctx.beginPath();
    ctx.moveTo(vanX + (laneX - vanX) * 0.1, vanY + (bottomY - vanY) * 0.1);
    ctx.lineTo(laneX, bottomY);
    ctx.stroke();
  }

  ctx.setLineDash([]);

  // Speed lines
  const speedAlpha = Math.min(0.3, (engine.speed - 1) * 0.1);
  if (speedAlpha > 0) {
    ctx.strokeStyle = `rgba(0, 255, 240, ${speedAlpha})`;
    ctx.lineWidth = 1;
    for (let i = 0; i < 8; i++) {
      const x = roadLeft + Math.random() * (roadRight - roadLeft);
      const y1 = vanY + Math.random() * (bottomY - vanY) * 0.5;
      ctx.beginPath();
      ctx.moveTo(x, y1);
      ctx.lineTo(x, y1 + 30);
      ctx.stroke();
    }
  }
}

function drawGate(
  ctx: CanvasRenderingContext2D,
  engine: SlalomEngine,
  gate: { laneIndex: number; z: number; answer: { display: string; value: number }; smashed: boolean; alive: boolean }
) {
  const proj = engine.project(gate.z);
  const cx = engine.laneCenterX(gate.laneIndex, gate.z);
  const lw = engine.laneWidthAt(gate.z);

  const gateHeight = 60 * proj.scale;
  const gateWidth = lw * 0.8;

  const isCorrect = engine.currentEquation && 
    gate.answer.value === engine.currentEquation.answer.value;
  
  const color = gate.smashed ? '#00FF7F' : 
                isCorrect ? CONFIG.colors.gateGood : 
                CONFIG.colors.gateWrong;

  ctx.shadowColor = color;
  ctx.shadowBlur = gate.smashed ? 20 : 10;

  // Gate arch
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, 4 * proj.scale);
  ctx.beginPath();
  ctx.moveTo(cx - gateWidth / 2, proj.y);
  ctx.lineTo(cx - gateWidth / 2, proj.y - gateHeight);
  ctx.lineTo(cx + gateWidth / 2, proj.y - gateHeight);
  ctx.lineTo(cx + gateWidth / 2, proj.y);
  ctx.stroke();

  // Answer text
  if (proj.scale > 0.15) {
    ctx.fillStyle = color;
    ctx.font = `bold ${Math.max(10, 24 * proj.scale)}px JetBrains Mono`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(gate.answer.display, cx, proj.y - gateHeight / 2);
  }

  ctx.shadowBlur = 0;
}

function drawPlayer(ctx: CanvasRenderingContext2D, engine: SlalomEngine) {
  const { player, playerX, phase } = engine;
  if (phase === 'start') return;

  const proj = engine.project(0);
  const x = playerX;
  const y = proj.y;
  const size = 18;

  // Player glow
  ctx.shadowColor = player.crashing ? CONFIG.colors.crash : CONFIG.colors.player;
  ctx.shadowBlur = player.crashing ? 30 : 20;

  // Trail effect when moving fast
  if (engine.speed > 1.5 && !player.crashing) {
    engine.particles.emitTrail(x, y + size, CONFIG.colors.player);
  }

  // Player body (triangle)
  ctx.fillStyle = player.crashing ? CONFIG.colors.crash : CONFIG.colors.player;
  ctx.beginPath();
  ctx.moveTo(x, y - size * 1.5);
  ctx.lineTo(x - size * 0.8, y + size * 0.5);
  ctx.lineTo(x + size * 0.8, y + size * 0.5);
  ctx.closePath();
  ctx.fill();

  // Snowboard
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(x - size, y + size * 0.6, size * 2, size * 0.3);

  ctx.shadowBlur = 0;

  // Crash flash
  if (player.crashing) {
    const flash = Math.sin(Date.now() * 0.02) > 0;
    if (flash) {
      ctx.fillStyle = 'rgba(255, 0, 64, 0.2)';
      ctx.fillRect(0, 0, engine.width, engine.height);
    }
  }
}
