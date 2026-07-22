interface GameUIProps {
  score: number;
  combo: number;
  distance: number;
  speed: number;
  equation: string;
  laneAnswers: string[];
  crashed: boolean;
  penaltyMode: boolean;
  difficulty: number;
}

export default function GameUI({
  score,
  combo,
  distance,
  speed,
  equation,
  laneAnswers,
  crashed,
  penaltyMode,
  difficulty,
}: GameUIProps) {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Top HUD */}
      <div className="absolute top-3 left-3 right-3 flex justify-between items-start">
        {/* Score */}
        <div>
          <p className="text-[#00FFF0]/60 font-mono text-[10px] tracking-wider">SCORE</p>
          <p className="text-[#00FFF0] font-mono text-xl font-bold neon-text">
            {score.toLocaleString()}
          </p>
        </div>

        {/* Stats */}
        <div className="text-right">
          <div className="flex items-center gap-3">
            <div>
              <p className="text-[#00FFF0]/60 font-mono text-[10px]">DIST</p>
              <p className="text-white font-mono text-xs">{distance}m</p>
            </div>
            <div>
              <p className="text-[#00FFF0]/60 font-mono text-[10px]">SPEED</p>
              <p className="text-white font-mono text-xs">{speed.toFixed(1)}x</p>
            </div>
            <div>
              <p className="text-[#00FFF0]/60 font-mono text-[10px]">LVL</p>
              <p className="text-[#FF0040] font-mono text-xs font-bold">{difficulty}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Combo indicator */}
      {combo > 1 && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2">
          <p className="text-[#FF0040] font-mono text-3xl font-bold neon-text-pink animate-pulse">
            {combo}x COMBO!
          </p>
        </div>
      )}

      {/* Equation display - prominent */}
      {equation && !crashed && (
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full px-4">
          <div className="bg-black/90 border-2 border-[#00FFF0]/50 px-6 py-4 rounded-lg max-w-sm mx-auto neon-border">
            <p className="text-[#00FFF0]/60 font-mono text-[10px] text-center mb-1">SOLVE THIS</p>
            <p className="text-white font-mono text-2xl text-center font-bold">{equation}</p>
          </div>
        </div>
      )}

      {/* Lane answers with clear indicators */}
      {!crashed && laneAnswers.some(a => a) && (
        <div className="absolute bottom-20 left-0 right-0 flex justify-center gap-4 px-4">
          {laneAnswers.map((answer, i) => (
            <div 
              key={i}
              className="bg-black/80 border-2 border-[#00FFF0]/30 px-4 py-3 rounded-lg min-w-[80px]"
            >
              <p className="text-[#00FFF0] font-mono text-lg text-center font-bold mb-1">
                {answer}
              </p>
              <p className="text-white/40 font-mono text-[10px] text-center">
                {i === 0 ? '← LEFT' : i === 1 ? '• CENTER' : 'RIGHT →'}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Mobile swipe hint */}
      {!crashed && (
        <div className="absolute bottom-4 left-0 right-0 md:hidden">
          <p className="text-[#00FFF0]/30 font-mono text-[10px] text-center">
            SWIPE ← → to move • TAP left/right to move
          </p>
        </div>
      )}

      {/* Desktop keyboard hint */}
      {!crashed && (
        <div className="absolute bottom-4 left-0 right-0 hidden md:block">
          <p className="text-[#00FFF0]/30 font-mono text-[10px] text-center">
            ← → or A/D to move
          </p>
        </div>
      )}

      {/* Crash overlay */}
      {crashed && !penaltyMode && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <div className="text-center">
            <p className="text-[#FF0040] font-mono text-5xl font-bold neon-text-pink animate-pulse">
              CRASH!
            </p>
            <p className="text-white/70 font-mono text-sm mt-3">
              Get ready to recover...
            </p>
          </div>
        </div>
      )}

      {/* Penalty mode - recovery equation */}
      {penaltyMode && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center bg-black/80 p-6 rounded-xl border-2 border-[#FF0040] mx-4">
            <p className="text-[#FF0040] font-mono text-sm font-bold mb-2">
              ⚠️ RECOVERY MODE
            </p>
            <p className="text-white/60 font-mono text-xs mb-4">
              Solve to get back on track!
            </p>
            <div className="bg-black/50 px-4 py-3 rounded-lg mb-4">
              <p className="text-white font-mono text-xl font-bold">{equation}</p>
            </div>
            <p className="text-[#FF0040]/60 font-mono text-[10px]">
              {window.innerWidth < 768 
                ? 'TAP left/center/right to answer' 
                : 'Press 1 (left), 2 (center), or 3 (right)'}
            </p>
          </div>
        </div>
      )}

      {/* Difficulty badge */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2">
        <div className="bg-black/60 px-3 py-1 rounded-full border border-[#00FFF0]/20">
          <p className="text-[#00FFF0]/60 font-mono text-[10px]">
            LEVEL {difficulty} — {difficulty <= 2 ? 'EASY' : difficulty <= 4 ? 'MEDIUM' : 'HARD'}
          </p>
        </div>
      </div>
    </div>
  );
}
