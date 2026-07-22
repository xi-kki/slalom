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
      <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
        {/* Score */}
        <div>
          <p className="text-[#00FFF0]/60 font-mono text-xs tracking-wider">SCORE</p>
          <p className="text-[#00FFF0] font-mono text-2xl font-bold neon-text">
            {score.toLocaleString()}
          </p>
        </div>

        {/* Stats */}
        <div className="text-right">
          <div className="flex items-center gap-4">
            <div>
              <p className="text-[#00FFF0]/60 font-mono text-xs">DIST</p>
              <p className="text-white font-mono text-sm">{distance}m</p>
            </div>
            <div>
              <p className="text-[#00FFF0]/60 font-mono text-xs">SPEED</p>
              <p className="text-white font-mono text-sm">{speed.toFixed(1)}x</p>
            </div>
            <div>
              <p className="text-[#00FFF0]/60 font-mono text-xs">LVL</p>
              <p className="text-[#FF0040] font-mono text-sm font-bold">{difficulty}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Combo indicator */}
      {combo > 1 && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2">
          <p className="text-[#FF0040] font-mono text-4xl font-bold neon-text-pink animate-pulse">
            {combo}x COMBO!
          </p>
        </div>
      )}

      {/* Equation display */}
      {equation && !crashed && (
        <div className="absolute bottom-32 left-1/2 -translate-x-1/2">
          <div className="bg-black/80 border border-[#00FFF0]/30 px-6 py-3 rounded">
            <p className="text-white font-mono text-xl text-center">{equation}</p>
          </div>
        </div>
      )}

      {/* Lane answers */}
      {!crashed && laneAnswers.some(a => a) && (
        <div className="absolute bottom-16 left-0 right-0 flex justify-center gap-8">
          {laneAnswers.map((answer, i) => (
            <div 
              key={i}
              className="bg-black/60 border border-[#00FFF0]/20 px-4 py-2 rounded"
            >
              <p className="text-[#00FFF0]/50 font-mono text-xs text-center mb-1">
                {i === 0 ? '←' : i === 1 ? '•' : '→'}
              </p>
              <p className="text-white font-mono text-lg text-center font-bold">
                {answer}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Crash overlay */}
      {crashed && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-[#FF0040] font-mono text-6xl font-bold neon-text-pink animate-pulse">
              CRASH!
            </p>
            <p className="text-white/60 font-mono text-sm mt-4">
              Solve the equation to recover
            </p>
          </div>
        </div>
      )}

      {/* Penalty mode indicator */}
      {penaltyMode && (
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2">
          <div className="bg-[#FF0040]/20 border border-[#FF0040] px-6 py-3 rounded animate-pulse">
            <p className="text-[#FF0040] font-mono text-sm text-center font-bold">
              ⚠️ RECOVERY MODE — SOLVE TO CONTINUE
            </p>
          </div>
        </div>
      )}

      {/* Controls hint (mobile) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 md:hidden">
        <p className="text-[#00FFF0]/30 font-mono text-xs text-center">
          SWIPE ← → to move
        </p>
      </div>
    </div>
  );
}
