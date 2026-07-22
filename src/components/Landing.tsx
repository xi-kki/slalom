import { useEffect, useState } from 'react';

interface LandingProps {
  onStart: () => void;
  highScore: number;
  onHelp?: () => void;
}

export default function Landing({ onStart, highScore, onHelp }: LandingProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#0a0a1a] via-[#000005] to-[#000005]">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid lines */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 240, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 240, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          animation: 'scroll 20s linear infinite'
        }} />
        
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#00FFF0] rounded-full opacity-50"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className={`relative z-10 text-center transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Logo */}
        <div className="mb-8">
          <h1 className="font-mono text-6xl md:text-8xl font-extrabold tracking-tighter">
            <span className="text-[#00FFF0] neon-text">SLA</span>
            <span className="text-white">LOM</span>
          </h1>
          <p className="text-[#00FFF0]/60 font-mono text-sm mt-2 tracking-widest">
            THE MATH-POWERED LANE SURFER
          </p>
        </div>

        {/* Snowboard emoji */}
        <div className="text-6xl mb-6 animate-float">🏂</div>

        {/* High Score */}
        {highScore > 0 && (
          <div className="mb-8">
            <p className="text-[#FF0040] font-mono text-sm">HIGH SCORE</p>
            <p className="text-[#FF0040] font-mono text-3xl font-bold neon-text-pink">
              {highScore.toLocaleString()}
            </p>
          </div>
        )}

        {/* Play Button */}
        <button
          onClick={onStart}
          className="group relative px-12 py-4 font-mono text-lg font-bold tracking-wider
                     bg-transparent border-2 border-[#00FFF0] text-[#00FFF0]
                     hover:bg-[#00FFF0] hover:text-black
                     transition-all duration-300 neon-border
                     hover:shadow-[0_0_30px_rgba(0,255,240,0.5)]"
        >
          <span className="relative z-10">START RUN</span>
          <div className="absolute inset-0 bg-[#00FFF0] opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>

        {/* Quick Examples */}
        <div className="mt-8 bg-black/40 border border-[#00FFF0]/20 p-4 rounded-lg max-w-sm mx-auto">
          <p className="text-[#00FFF0] font-mono text-xs mb-3 tracking-wider">HOW TO PLAY</p>
          <div className="space-y-3 text-left">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🏂</span>
              <div>
                <p className="text-white font-mono text-sm">Equation appears</p>
                <p className="text-white/50 font-mono text-xs">"3 + 5 = ?"</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">↔️</span>
              <div>
                <p className="text-white font-mono text-sm">Move to the answer</p>
                <p className="text-white/50 font-mono text-xs">8 is in the left lane</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">✅</span>
              <div>
                <p className="text-white font-mono text-sm">Pass through to score</p>
                <p className="text-white/50 font-mono text-xs">Build combos for bonus!</p>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-6 space-y-1 text-[#00FFF0]/50 text-xs font-mono">
          <p>← → or A/D to move • Swipe on mobile</p>
        </div>

        {/* Help button */}
        {onHelp && (
          <button
            onClick={onHelp}
            className="mt-4 text-[#00FFF0]/40 hover:text-[#00FFF0] font-mono text-xs transition-colors"
          >
            📚 How to Play
          </button>
        )}
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateY(0); }
          100% { transform: translateY(50px); }
        }
      `}</style>
    </div>
  );
}
