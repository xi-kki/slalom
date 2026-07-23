import { useEffect, useState, useRef } from 'react';

interface LandingProps {
  onStart: () => void;
  highScore: number;
  onHelp?: () => void;
}

export default function Landing({ onStart, highScore, onHelp }: LandingProps) {
  const [visible, setVisible] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Animated background with falling snow/particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; size: number; speed: number; opacity: number }[] = [];
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speed: Math.random() * 1 + 0.5,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 5, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw neon grid perspective
      ctx.strokeStyle = 'rgba(0, 255, 240, 0.15)';
      ctx.lineWidth = 1;
      const horizon = canvas.height * 0.35;
      
      // Horizontal lines
      for (let i = 0; i < 20; i++) {
        const y = horizon + (canvas.height - horizon) * (i / 20);
        const scale = (y - horizon) / (canvas.height - horizon);
        ctx.globalAlpha = scale * 0.5;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Vertical perspective lines
      const centerX = canvas.width / 2;
      for (let i = -10; i <= 10; i++) {
        const x = centerX + i * 100;
        ctx.globalAlpha = 0.3;
        ctx.beginPath();
        ctx.moveTo(centerX, horizon);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Falling snow particles
      ctx.globalAlpha = 1;
      for (const p of particles) {
        ctx.fillStyle = `rgba(0, 255, 240, ${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        
        p.y += p.speed;
        p.x += Math.sin(p.y * 0.01) * 0.5;
        
        if (p.y > canvas.height) {
          p.y = 0;
          p.x = Math.random() * canvas.width;
        }
      }

      animId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animId);
  }, []);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#000005] overflow-hidden">
      {/* Animated canvas background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#000005] via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#000005] via-transparent to-transparent h-1/3" />

      {/* Content */}
      <div className={`relative z-10 text-center px-4 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Logo with glow effect */}
        <div className="mb-6 relative">
          <h1 className="font-mono text-6xl md:text-8xl font-extrabold tracking-tighter relative">
            <span className="text-[#00FFF0] relative">
              SLA
              <span className="absolute inset-0 text-[#00FFF0] blur-xl opacity-50">SLA</span>
            </span>
            <span className="text-white relative">
              LOM
              <span className="absolute inset-0 text-white blur-xl opacity-30">LOM</span>
            </span>
          </h1>
          <p className="text-[#00FFF0]/60 font-mono text-xs mt-2 tracking-[0.3em]">
            MATH-POWERED LANE SURFER
          </p>
        </div>

        {/* Animated snowboarder */}
        <div className="relative mb-6">
          <div className="text-7xl animate-bounce" style={{ animationDuration: '1.5s' }}>🏂</div>
          {/* Speed lines behind */}
          <div className="absolute inset-0 flex items-center justify-center opacity-30">
            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#00FFF0] to-transparent animate-pulse" />
          </div>
        </div>

        {/* High Score */}
        {highScore > 0 && (
          <div className="mb-6 bg-[#FF0040]/10 border border-[#FF0040]/30 px-4 py-2 rounded-lg inline-block">
            <p className="text-[#FF0040]/60 font-mono text-[10px] tracking-wider">HIGH SCORE</p>
            <p className="text-[#FF0040] font-mono text-2xl font-bold" style={{ textShadow: '0 0 20px rgba(255, 0, 64, 0.5)' }}>
              {highScore.toLocaleString()}
            </p>
          </div>
        )}

        {/* Example equation preview */}
        <div className="bg-black/60 backdrop-blur-sm border border-[#00FFF0]/30 p-4 rounded-xl mb-6 max-w-xs mx-auto">
          <p className="text-[#00FFF0]/50 font-mono text-[9px] mb-2 tracking-wider">EXAMPLE</p>
          <p className="text-white font-mono text-2xl font-bold mb-3">2 + 3 = ?</p>
          <div className="flex justify-center gap-2">
            {['5', '4', '6'].map((ans, i) => (
              <div 
                key={i}
                className={`px-4 py-2 rounded-lg font-mono text-sm font-bold transition-all ${
                  i === 0 
                    ? 'bg-[#00FF7F]/20 border-2 border-[#00FF7F] text-[#00FF7F] shadow-[0_0_15px_rgba(0,255,127,0.3)]' 
                    : 'bg-white/5 border border-white/20 text-white/40'
                }`}
              >
                {ans}
              </div>
            ))}
          </div>
          <p className="text-[#00FFF0]/40 font-mono text-[9px] mt-2">Tap the correct answer!</p>
        </div>

        {/* Play Button */}
        <button
          onClick={onStart}
          className="group relative px-12 py-4 font-mono text-base font-bold tracking-wider
                     bg-[#00FFF0] text-black rounded-xl
                     transition-all duration-300
                     shadow-[0_0_30px_rgba(0,255,240,0.4)]
                     hover:shadow-[0_0_50px_rgba(0,255,240,0.6)]
                     hover:scale-105 active:scale-95"
        >
          <span className="relative z-10 flex items-center gap-2">
            START PLAYING
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </span>
        </button>

        {/* Help link */}
        <button
          onClick={onHelp}
          className="mt-4 text-[#00FFF0]/40 hover:text-[#00FFF0] font-mono text-xs transition-colors block mx-auto"
        >
          📚 How to Play
        </button>

        {/* Features */}
        <div className="mt-8 flex flex-wrap justify-center gap-4 text-[10px] font-mono text-[#00FFF0]/40">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-[#00FF7F] rounded-full" />
            6 Levels
          </span>
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-[#00FFF0] rounded-full" />
            Mobile Ready
          </span>
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-[#FF0040] rounded-full" />
            Free to Play
          </span>
        </div>
      </div>
    </div>
  );
}
