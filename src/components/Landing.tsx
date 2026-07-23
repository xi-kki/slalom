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
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#00FFF0] rounded-full opacity-40"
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
      <div className={`relative z-10 text-center px-4 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Logo */}
        <div className="mb-4">
          <h1 className="font-mono text-5xl md:text-7xl font-extrabold tracking-tighter">
            <span className="text-[#00FFF0] neon-text">SLA</span>
            <span className="text-white">LOM</span>
          </h1>
          <p className="text-[#00FFF0]/50 font-mono text-xs mt-1 tracking-widest">
            MATH SNOWBOARD GAME
          </p>
        </div>

        {/* Snowboard emoji */}
        <div className="text-6xl mb-4 animate-float">🏂</div>

        {/* High Score */}
        {highScore > 0 && (
          <div className="mb-4">
            <p className="text-[#FF0040]/60 font-mono text-[10px]">HIGH SCORE</p>
            <p className="text-[#FF0040] font-mono text-xl font-bold neon-text-pink">
              {highScore.toLocaleString()}
            </p>
          </div>
        )}

        {/* Quick preview */}
        <div className="bg-black/40 border border-[#00FFF0]/20 p-3 rounded-lg mb-4 max-w-xs mx-auto">
          <p className="text-[#00FFF0]/60 font-mono text-[9px] mb-2">EXAMPLE</p>
          <p className="text-white font-mono text-lg font-bold">2 + 3 = ?</p>
          <div className="flex justify-center gap-2 mt-2">
            <span className="bg-[#00FF7F]/20 border border-[#00FF7F] text-[#00FF7F] px-3 py-1 rounded font-mono text-xs font-bold">5</span>
            <span className="bg-black/50 border border-white/20 text-white/50 px-3 py-1 rounded font-mono text-xs">4</span>
            <span className="bg-black/50 border border-white/20 text-white/50 px-3 py-1 rounded font-mono text-xs">6</span>
          </div>
        </div>

        {/* Play Button */}
        <button
          onClick={onStart}
          className="group relative px-10 py-3 font-mono text-base font-bold tracking-wider
                     bg-[#00FFF0] text-black rounded-lg
                     hover:bg-[#00FFF0]/80
                     transition-all duration-300
                     shadow-[0_0_20px_rgba(0,255,240,0.3)]
                     hover:shadow-[0_0_30px_rgba(0,255,240,0.5)]"
        >
          START PLAYING
        </button>

        {/* Help link */}
        <button
          onClick={onHelp}
          className="mt-3 text-[#00FFF0]/40 hover:text-[#00FFF0] font-mono text-[10px] transition-colors block mx-auto"
        >
          📚 How to Play
        </button>

        {/* Controls hint */}
        <p className="mt-3 text-[#00FFF0]/30 font-mono text-[9px]">
          {window.innerWidth < 768 ? 'Tap to answer • Swipe to move' : 'Press 1, 2, 3 to answer'}
        </p>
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
