# Slalom — CLAUDE.md

## 🎯 Overview
- **One-liner:** Math-powered lane surfer — solve equations to pass gates while snowboarding down a neon slope
- **Type:** Web2 / Game
- **Status:** 🟢 Building

## 🏗️ Tech Stack
- Language: TypeScript
- Frontend: React + Vite + Tailwind CSS
- Canvas: HTML5 Canvas 2D
- Fonts: JetBrains Mono + Inter
- Hosting: Vercel

## 📁 Structure
```
slalom/
├── src/
│   ├── components/
│   │   ├── Landing.tsx      # Start screen
│   │   ├── GameCanvas.tsx   # 3D road + gates renderer
│   │   ├── GameUI.tsx       # HUD overlay
│   │   └── GameOver.tsx     # End screen
│   ├── game/
│   │   ├── engine.ts        # Core game engine
│   │   └── equations.ts     # Math equation generator
│   ├── types.ts             # TypeScript types + CONFIG
│   ├── App.tsx              # Main app with state management
│   ├── main.tsx             # Entry point
│   └── index.css            # Tailwind + neon styles
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── package.json
├── CLAUDE.md
└── README.md
```

## 🧠 Architecture
- **Engine:** SlalomEngine class handles all game logic (road projection, gates, collisions, scoring)
- **Equations:** 6 difficulty levels from basic arithmetic to fractions
- **Renderer:** Canvas 2D with pseudo-3D projection
- **Controls:** Keyboard (←→ or A/D) + Touch (swipe)

## ⚡ Build Order
1. ✅ Engine + Types (done)
2. ✅ Equations (done)
3. ✅ Landing page
4. ✅ Game canvas renderer
5. ✅ HUD overlay
6. ✅ Game over screen
7. 🔧 Polish + deploy

## 🔐 Security
1. No hardcoded secrets
2. No server-side code (static game)
3. Local storage for high scores only

## ✅ Quality Gates
- [ ] No console.log in production
- [ ] Responsive on mobile
- [ ] Touch controls work
- [ ] Keyboard controls work
- [ ] High score persists
- [ ] README written

## 🚫 What NOT To Do
- Don't add backend/server
- Don't add auth
- Don't overcomplicate the math engine
- Don't add features beyond MVP
