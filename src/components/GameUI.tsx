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
  onAnswer?: (lane: number) => void;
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
  onAnswer,
}: GameUIProps) {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Top HUD - compact */}
      <div className="absolute top-2 left-2 right-2 flex justify-between items-start">
        <div>
          <p className="text-[#00FFF0]/50 font-mono text-[9px]">SCORE</p>
          <p className="text-[#00FFF0] font-mono text-lg font-bold neon-text">
            {score.toLocaleString()}
          </p>
        </div>
        <div className="text-right flex items-center gap-3">
          <div>
            <p className="text-[#00FFF0]/50 font-mono text-[9px]">LVL</p>
            <p className="text-[#FF0040] font-mono text-sm font-bold">{difficulty}</p>
          </div>
          <div>
            <p className="text-[#00FFF0]/50 font-mono text-[9px]">SPEED</p>
            <p className="text-white font-mono text-sm">{speed.toFixed(1)}x</p>
          </div>
        </div>
      </div>

      {/* Combo */}
      {combo > 1 && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2">
          <p className="text-[#FF0040] font-mono text-2xl font-bold neon-text-pink animate-pulse">
            {combo}x
          </p>
        </div>
      )}

      {/* Equation - clear and prominent */}
      {equation && !crashed && !penaltyMode && (
        <div className="absolute top-1/3 left-0 right-0 px-4">
          <div className="bg-black/90 border-2 border-[#00FFF0]/60 py-3 px-4 rounded-xl max-w-xs mx-auto">
            <p className="text-[#00FFF0]/60 font-mono text-[9px] text-center mb-1">SOLVE</p>
            <p className="text-white font-mono text-xl text-center font-bold">{equation}</p>
          </div>
        </div>
      )}

      {/* ANSWER BUTTONS - Mobile: Bottom third, clearly separated from swipe area */}
      {!crashed && !penaltyMode && laneAnswers.some(a => a) && (
        <div className="absolute bottom-0 left-0 right-0 p-3 pb-4">
          <p className="text-[#00FFF0]/40 font-mono text-[9px] text-center mb-2">
            TAP YOUR ANSWER
          </p>
          <div className="flex gap-2 justify-center">
            {laneAnswers.map((answer, i) => (
              <button
                key={i}
                onClick={() => onAnswer?.(i)}
                className="pointer-events-auto
                           flex-1 max-w-[100px]
                           bg-black/80 border-2 border-[#00FFF0]/40 
                           hover:border-[#00FFF0] hover:bg-[#00FFF0]/20
                           active:bg-[#00FFF0]/40 active:scale-95
                           transition-all duration-100
                           py-3 px-2 rounded-xl"
              >
                <p className="text-white font-mono text-lg font-bold">{answer}</p>
                <p className="text-[#00FFF0]/50 font-mono text-[8px]">
                  {i === 0 ? 'LEFT' : i === 1 ? 'MID' : 'RIGHT'}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Movement hint - only show when no equation */}
      {!crashed && !penaltyMode && !equation && (
        <div className="absolute bottom-4 left-0 right-0">
          <p className="text-[#00FFF0]/30 font-mono text-[10px] text-center">
            {window.innerWidth < 768 ? 'SWIPE ← → to move' : '← → or A/D to move'}
          </p>
        </div>
      )}

      {/* Crash overlay */}
      {crashed && !penaltyMode && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60">
          <div className="text-center">
            <p className="text-[#FF0040] font-mono text-4xl font-bold neon-text-pink animate-pulse">
              CRASH!
            </p>
          </div>
        </div>
      )}

      {/* Penalty/Recovery mode - big answer buttons */}
      {penaltyMode && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80">
          <div className="text-center mb-6">
            <p className="text-[#FF0040] font-mono text-sm font-bold mb-2">
              ⚠️ RECOVER
            </p>
            <div className="bg-black/50 border-2 border-[#FF0040] px-6 py-3 rounded-xl">
              <p className="text-white font-mono text-2xl font-bold">{equation}</p>
            </div>
          </div>
          
          <p className="text-[#FF0040]/60 font-mono text-xs mb-3">TAP TO ANSWER</p>
          <div className="flex gap-3">
            {laneAnswers.map((answer, i) => (
              <button
                key={i}
                onClick={() => onAnswer?.(i)}
                className="pointer-events-auto
                           bg-[#FF0040]/20 border-2 border-[#FF0040]/60
                           hover:border-[#FF0040] hover:bg-[#FF0040]/30
                           active:bg-[#FF0040]/50 active:scale-95
                           transition-all duration-100
                           px-6 py-4 rounded-xl min-w-[80px]"
              >
                <p className="text-white font-mono text-xl font-bold">{answer}</p>
                <p className="text-[#FF0040]/60 font-mono text-[9px]">
                  {i === 0 ? '1' : i === 1 ? '2' : '3'}
                </p>
              </button>
            ))}
          </div>
          <p className="text-[#FF0040]/40 font-mono text-[10px] mt-4">
            {window.innerWidth < 768 ? 'Tap the correct answer' : 'Press 1, 2, or 3'}
          </p>
        </div>
      )}
    </div>
  );
}
