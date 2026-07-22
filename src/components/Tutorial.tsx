import { useState } from 'react';

interface TutorialProps {
  onClose: () => void;
}

const examples = [
  { level: 1, type: 'Addition', equation: '3 + 5 = ?', answer: '8', hint: 'Add the numbers' },
  { level: 1, type: 'Subtraction', equation: '12 - 4 = ?', answer: '8', hint: 'Subtract second from first' },
  { level: 1, type: 'Multiplication', equation: '6 × 7 = ?', answer: '42', hint: 'Multiply the numbers' },
  { level: 2, type: 'Simple Algebra', equation: 'x + 4 = 9', answer: '5', hint: 'What plus 4 equals 9?' },
  { level: 3, type: 'Multiplication Algebra', equation: '3x = 12', answer: '4', hint: 'What times 3 equals 12?' },
  { level: 4, type: 'Two-Step', equation: '2x + 3 = 11', answer: '4', hint: 'Subtract 3, then divide by 2' },
];

export default function Tutorial({ onClose }: TutorialProps) {
  const [currentExample, setCurrentExample] = useState(0);

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/95 z-50">
      <div className="max-w-md w-full mx-4">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-[#00FFF0] font-mono text-2xl font-bold neon-text mb-2">
            📚 HOW TO PLAY
          </h2>
          <p className="text-white/60 font-mono text-sm">
            Solve math equations to snowboard through gates!
          </p>
        </div>

        {/* Example Card */}
        <div className="bg-black/50 border-2 border-[#00FFF0]/30 p-5 rounded-xl mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[#00FFF0]/60 font-mono text-xs">
              LEVEL {examples[currentExample].level}
            </span>
            <span className="text-[#FF0040] font-mono text-xs font-bold">
              {examples[currentExample].type}
            </span>
          </div>
          
          <div className="bg-black/50 p-4 rounded-lg mb-4">
            <p className="text-white font-mono text-3xl text-center font-bold">
              {examples[currentExample].equation}
            </p>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">💡</span>
            <p className="text-[#00FFF0] font-mono text-sm">
              {examples[currentExample].hint}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl">✅</span>
            <p className="text-white font-mono text-sm">
              Answer: <span className="text-[#00FF7F] font-bold">{examples[currentExample].answer}</span>
            </p>
          </div>
        </div>

        {/* Example Navigation */}
        <div className="flex justify-center gap-2 mb-6">
          {examples.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentExample(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === currentExample 
                  ? 'bg-[#00FFF0] w-6' 
                  : 'bg-[#00FFF0]/30 hover:bg-[#00FFF0]/50'
              }`}
            />
          ))}
        </div>

        {/* Tips */}
        <div className="bg-black/30 border border-[#00FFF0]/20 p-4 rounded-lg mb-6">
          <p className="text-[#00FFF0] font-mono text-xs mb-2">🎯 QUICK TIPS</p>
          <ul className="space-y-2 text-white/70 font-mono text-xs">
            <li>• <span className="text-[#00FFF0]">Green gates</span> = correct answer</li>
            <li>• <span className="text-[#FF0040]">Red gates</span> = wrong answer</li>
            <li>• Move to the lane with the right answer</li>
            <li>• Build combos for bonus points!</li>
            <li>• Wrong answer = crash, solve to recover</li>
          </ul>
        </div>

        {/* Controls */}
        <div className="bg-black/30 border border-[#00FFF0]/20 p-4 rounded-lg mb-6">
          <p className="text-[#00FFF0] font-mono text-xs mb-2">🎮 CONTROLS</p>
          <div className="grid grid-cols-2 gap-4 text-white/70 font-mono text-xs">
            <div>
              <p className="text-[#00FFF0] mb-1">Desktop:</p>
              <p>← → or A/D</p>
            </div>
            <div>
              <p className="text-[#00FFF0] mb-1">Mobile:</p>
              <p>Swipe or tap zones</p>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full py-3 font-mono text-sm font-bold tracking-wider
                     bg-[#00FFF0] text-black
                     hover:bg-[#00FFF0]/80
                     transition-all duration-300 rounded-lg"
        >
          GOT IT — LET'S RIDE! 🏂
        </button>

        {/* Don't show again */}
        <p className="text-center text-white/30 font-mono text-[10px] mt-3">
          This tutorial won't show again
        </p>
      </div>
    </div>
  );
}
