import { useEffect, useState } from 'react';

interface GameOverProps {
  score: number;
  distance: number;
  perfectCount: number;
  highScore: number;
  onRestart: () => void;
  onMenu: () => void;
}

export default function GameOver({
  score,
  distance,
  perfectCount,
  highScore,
  onRestart,
  onMenu,
}: GameOverProps) {
  const [visible, setVisible] = useState(false);
  const isNewHighScore = score >= highScore && score > 0;

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/90 backdrop-blur-sm">
      <div className={`text-center transition-all duration-500 ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        {/* Title */}
        <h2 className="font-mono text-4xl md:text-5xl font-bold text-[#FF0040] neon-text-pink mb-2">
          GAME OVER
        </h2>
        
        {isNewHighScore && (
          <p className="text-[#00FFF0] font-mono text-lg neon-text animate-pulse mb-4">
            🎉 NEW HIGH SCORE! 🎉
          </p>
        )}

        {/* Stats */}
        <div className="bg-black/50 border border-[#00FFF0]/20 p-6 rounded-lg mt-6 mb-8">
          <div className="grid grid-cols-3 gap-6">
            <div>
              <p className="text-[#00FFF0]/60 font-mono text-xs">SCORE</p>
              <p className="text-white font-mono text-2xl font-bold">{score.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-[#00FFF0]/60 font-mono text-xs">DISTANCE</p>
              <p className="text-white font-mono text-2xl font-bold">{distance}m</p>
            </div>
            <div>
              <p className="text-[#00FFF0]/60 font-mono text-xs">PERFECT</p>
              <p className="text-[#00FFF0] font-mono text-2xl font-bold">{perfectCount}</p>
            </div>
          </div>

          {highScore > 0 && (
            <div className="mt-4 pt-4 border-t border-[#00FFF0]/20">
              <p className="text-[#FF0040]/60 font-mono text-xs">HIGH SCORE</p>
              <p className="text-[#FF0040] font-mono text-xl font-bold">{highScore.toLocaleString()}</p>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onRestart}
            className="group relative px-8 py-3 font-mono text-sm font-bold tracking-wider
                       bg-transparent border-2 border-[#00FFF0] text-[#00FFF0]
                       hover:bg-[#00FFF0] hover:text-black
                       transition-all duration-300 neon-border"
          >
            <span className="relative z-10">PLAY AGAIN</span>
          </button>

          <button
            onClick={onMenu}
            className="group relative px-8 py-3 font-mono text-sm font-bold tracking-wider
                       bg-transparent border-2 border-[#00FFF0]/50 text-[#00FFF0]/50
                       hover:border-[#00FFF0] hover:text-[#00FFF0]
                       transition-all duration-300"
          >
            <span className="relative z-10">MENU</span>
          </button>
        </div>

        {/* Share */}
        <div className="mt-6">
          <button
            onClick={() => {
              const text = `🎿 Slalom Score: ${score.toLocaleString()} | ${distance}m | ${perfectCount} perfect gates! Can you beat me?`;
              if (navigator.share) {
                navigator.share({ title: 'Slalom', text });
              } else {
                navigator.clipboard.writeText(text);
                alert('Score copied to clipboard!');
              }
            }}
            className="text-[#00FFF0]/40 hover:text-[#00FFF0] font-mono text-xs transition-colors"
          >
            📤 Share Score
          </button>
        </div>
      </div>
    </div>
  );
}
