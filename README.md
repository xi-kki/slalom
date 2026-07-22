# 🏂 Slalom — The Math-Powered Lane Surfer

**Solve equations. Dodge obstacles. Ride the neon slope.**

A fast-paced math game where you snowboard down a neon-lit slope, solving equations to pass through gates. Get it right and keep cruising. Get it wrong and crash!

![Slalom](https://img.shields.io/badge/STATUS-LIVE-brightgreen) ![TypeScript](https://img.shields.io/badge/TYPESCRIPT-blue) ![React](https://img.shields.io/badge/REACT-61DAFB) ![Tailwind](https://img.shields.io/badge/TAILWIND-06B6D4)

## ✨ Features

- 🎮 **3-Lane Gameplay** — Move left/right to dodge and solve
- 🧮 **6 Difficulty Levels** — From basic arithmetic to fractions
- 🎨 **Neon Aesthetic** — Cyberpunk-inspired visuals
- 📱 **Mobile Optimized** — Swipe or tap to play
- 💾 **High Score** — Local storage persistence
- ⚡ **60fps Performance** — Optimized Canvas 2D rendering

## 🎮 Controls

| Platform | Controls |
|----------|----------|
| **Desktop** | ← → or A/D to move |
| **Mobile** | Swipe left/right or tap zones |

## 🚀 Quick Start

```bash
# Clone
git clone https://github.com/xi-kki/slalom.git
cd slalom

# Install
npm install

# Dev
npm run dev

# Build
npm run build

# Preview
npm run preview
```

## 🧮 Math Levels

| Level | Type | Example |
|-------|------|---------|
| 1 | Basic Arithmetic | `3 + 5 = ?` |
| 2 | Simple Algebra | `x + 4 = 9` |
| 3 | Multiplication | `3x = 12` |
| 4 | Two-Step | `2x + 3 = 11` |
| 5 | Negatives | `x - 7 = -2` |
| 6 | Fractions | `12 ÷ 4 = ?` |

## 🏗️ Tech Stack

- **Frontend:** React 18 + TypeScript
- **Styling:** Tailwind CSS
- **Canvas:** HTML5 Canvas 2D
- **Build:** Vite
- **Font:** JetBrains Mono

## 📁 Structure

```
slalom/
├── src/
│   ├── components/
│   │   ├── Landing.tsx      # Start screen
│   │   ├── GameCanvas.tsx   # 3D renderer
│   │   ├── GameUI.tsx       # HUD overlay
│   │   └── GameOver.tsx     # End screen
│   ├── game/
│   │   ├── engine.ts        # Core engine
│   │   └── equations.ts     # Math generator
│   ├── types.ts             # Types + config
│   └── App.tsx              # Main app
├── package.json
└── README.md
```

## 🎯 Game Mechanics

1. **Approach Gates** — Math equations appear as gates on the slope
2. **Solve Fast** — Each gate has 3 answers (1 correct, 2 wrong)
3. **Move to Correct Lane** — Dodge into the right answer
4. **Build Combos** — consecutive correct answers = bonus points
5. **Crash Recovery** — Wrong answer = crash, solve to recover
6. **Speed Increases** — Get faster as you progress

## 📊 Scoring

- **Base:** 100 points per gate × speed multiplier
- **Combo:** +1 per consecutive correct answer
- **Perfect:** Bonus for hitting correct answer perfectly

## 🛠️ Development

```bash
# Lint
npm run lint

# Type check
npx tsc --noEmit
```

## 📄 License

MIT © xi-kki

---

Built with 💜 and ☕
