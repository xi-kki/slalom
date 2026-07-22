/**
 * Slalom — Equation Generator
 *
 * Generates math equations with increasing difficulty.
 * Each equation produces 3 candidate answers (one correct, two distractors).
 */

import type { Equation, GateAnswer } from '../types';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function asAnswer(n: number): GateAnswer {
  // Check if it's essentially an integer
  if (Number.isInteger(n)) {
    return { display: n.toString(), value: n };
  }
  // Try simple fractions
  const abs = Math.abs(n);
  const frac = abs - Math.floor(abs);
  if (frac < 0.01) {
    return { display: Math.round(n).toString(), value: Math.round(n) };
  }
  // Common fractions
  const fractions: [number, string, number][] = [
    [1/2, '½', 0.5], [1/3, '⅓', 1/3], [2/3, '⅔', 2/3],
    [1/4, '¼', 0.25], [3/4, '¾', 0.75], [1/5, '⅕', 0.2],
    [2/5, '⅖', 0.4], [3/5, '⅗', 0.6], [4/5, '⅘', 0.8],
    [1/6, '⅙', 1/6], [5/6, '⅚', 5/6], [1/8, '⅛', 0.125],
    [3/8, '⅜', 0.375], [5/8, '⅝', 0.625], [7/8, '⅞', 0.875],
  ];
  const sign = n < 0 ? '-' : '';
  for (const [val, disp, approx] of fractions) {
    if (Math.abs(Math.abs(n) - approx) < 0.01) {
      return { display: sign + disp, value: sign === '-' ? -approx : approx };
    }
  }
  // Fallback: show as decimal to 2 places
  return { display: n.toFixed(2), value: n };
}

function generateDistractors(answer: number, correctDisplay: string): GateAnswer[] {
  const distractors: GateAnswer[] = [];
  const used = new Set<number>([answer]);

  // Generate nearby integers as distractors
  const candidates = [];
  for (let offset = -3; offset <= 3; offset++) {
    if (offset === 0) continue;
    const val = Math.round(answer) + offset;
    if (!used.has(val) && val >= -20 && val <= 20) {
      candidates.push(val);
      used.add(val);
    }
  }

  // Add answer + 1 and answer - 1 for close-but-wrong
  if (!used.has(answer + 1) && answer + 1 >= -20 && answer + 1 <= 20) {
    candidates.unshift(answer + 1);
    used.add(answer + 1);
  }
  if (!used.has(answer - 1) && answer - 1 >= -20 && answer - 1 <= 20) {
    candidates.unshift(answer - 1);
    used.add(answer - 1);
  }

  // Pick 2 distractors
  const picked = shuffle(candidates).slice(0, 2);
  for (const v of picked) {
    distractors.push(asAnswer(v));
  }

  return distractors;
}

/** Level 1-2: Simple arithmetic */
function genEasy(): Equation {
  const a = randInt(2, 12);
  const b = randInt(2, 12);
  const ops: [string, (a: number, b: number) => number][] = [
    ['+', (a, b) => a + b],
    ['-', (a, b) => a - b],
    ['×', (a, b) => a * b],
  ];
  const [op, fn] = pick(ops);
  let answer = fn(a, b);
  // For division, make it clean
  if (op === '×') {
    // Sometimes show division version
    if (Math.random() < 0.3) {
      const display = `${answer} ÷ ${a} = ?`;
      const ans = asAnswer(b);
      const dist = generateDistractors(ans.value, ans.display);
      return {
        display,
        answer: ans,
        candidates: shuffle([ans, ...dist]),
        difficulty: 1,
      };
    }
  }
  const display = `${a} ${op} ${b} = ?`;
  const ans = asAnswer(answer);
  const dist = generateDistractors(ans.value, ans.display);
  return {
    display,
    answer: ans,
    candidates: shuffle([ans, ...dist]),
    difficulty: 1,
  };
}

/** Level 2-3: Simple algebra x + b = c */
function genAlgebra(): Equation {
  const x = randInt(2, 12);
  const b = randInt(1, 10);
  const c = x + b;
  const display = `x + ${b} = ${c}`;
  const ans = asAnswer(x);
  const dist = generateDistractors(ans.value, ans.display);
  return { display, answer: ans, candidates: shuffle([ans, ...dist]), difficulty: 2 };
}

/** Level 3-4: Multiplication algebra a × x = c */
function genMultAlgebra(): Equation {
  const a = randInt(2, 9);
  const x = randInt(2, 12);
  const c = a * x;
  const display = `${a}x = ${c}`;
  const ans = asAnswer(x);
  const dist = generateDistractors(ans.value, ans.display);
  return { display, answer: ans, candidates: shuffle([ans, ...dist]), difficulty: 3 };
}

/** Level 4-5: Two-step ax + b = c */
function genTwoStep(): Equation {
  const a = randInt(2, 6);
  const x = randInt(2, 8);
  const b = randInt(1, 10);
  const c = a * x + b;
  const display = `${a}x + ${b} = ${c}`;
  const ans = asAnswer(x);
  const dist = generateDistractors(ans.value, ans.display);
  return { display, answer: ans, candidates: shuffle([ans, ...dist]), difficulty: 4 };
}

/** Level 5: Negative numbers */
function genNegative(): Equation {
  const pattern = randInt(1, 3);
  let display: string;
  let answer: number;

  switch (pattern) {
    case 1: { // x - b = -c
      const x = randInt(1, 8);
      const b = randInt(x + 1, x + 6);
      const c = b - x;
      display = `x - ${b} = -${c}`;
      answer = x;
      break;
    }
    case 2: { // ax + b = -c
      const a = randInt(2, 5);
      const x = randInt(1, 5);
      const b = randInt(5, 10);
      const c = -(a * x + b);
      display = `${a}x + ${b} = ${c}`;
      answer = x;
      break;
    }
    default: { // Negative result: a - b = ?
      const a = randInt(1, 10);
      const b = randInt(a + 1, a + 8);
      display = `${a} - ${b} = ?`;
      answer = a - b;
      break;
    }
  }
  const ans = asAnswer(answer);
  const dist = generateDistractors(ans.value, ans.display);
  return { display, answer: ans, candidates: shuffle([ans, ...dist]), difficulty: 5 };
}

/** Level 6: Fractions and mixed */
function genFraction(): Equation {
  const pattern = randInt(1, 3);
  let display: string;
  let answer: number;

  switch (pattern) {
    case 1: { // Division with clean result
      const a = randInt(2, 6);
      const b = a * randInt(2, 6);
      display = `${b} ÷ ${a} = ?`;
      answer = b / a;
      break;
    }
    case 2: { // x ÷ a = b
      const a = randInt(2, 5);
      const x = a * randInt(2, 8);
      const b = x / a;
      display = `x ÷ ${a} = ${b}`;
      answer = x;
      break;
    }
    default: { // 2x + 1 = 3x - 1 (balance)
      const x = randInt(3, 8);
      display = `${x} × 2 = ?`;
      answer = x * 2;
      break;
    }
  }
  const ans = asAnswer(answer);
  const dist = generateDistractors(ans.value, ans.display);
  return { display, answer: ans, candidates: shuffle([ans, ...dist]), difficulty: 6 };
}

/** Generate equation based on difficulty level (1-6) */
export function generateEquation(difficulty: number): Equation {
  const clamped = Math.min(6, Math.max(1, difficulty));
  const roll = Math.random();

  // Mix in some easier ones at lower difficulties
  if (clamped <= 2) return genEasy();
  if (clamped <= 3) return pick([genEasy, genAlgebra])();
  if (clamped <= 4) return pick([genAlgebra, genMultAlgebra])();
  if (clamped <= 5) return pick([genMultAlgebra, genTwoStep, genNegative])();
  return pick([genTwoStep, genNegative, genFraction])();
}
