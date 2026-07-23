import { useState } from 'react';

interface TutorialProps {
  onClose: () => void;
}

const examples = [
  { level: 1, type: 'Addition', equation: '2 + 3 = ?', answer: '5', hint: 'Just add the numbers!' },
  { level: 1, type: 'Addition', equation: '4 + 1 = ?', answer: '5', hint: 'Count forward from 4' },
  { level: 2, type: 'Subtraction', equation: '8 - 3 = ?', answer: '5', hint: 'Count back from 8' },
  { level: 3, type: 'Algebra', equation: 'x + 2 = 7', answer: '5', hint: 'What plus 2 equals 7?' },
];

export default function Tutorial({ onClose }: TutorialProps) {
  const [currentExample, setCurrentExample] = useState(0);

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/95 z-50 overflow-auto">
      <div className="max-w-sm w-full mx-4 py-8">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-[#00FFF0] font-mono text-2xl font-bold neon-text mb-2">
            🏂 HOW TO PLAY
          </h2>
          <p className="text-white/60 font-mono text-xs">
            Super easy to learn!
          </p>
        </div>

        {/* Step 1: See the equation */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-[#00FFF0] text-black font-mono text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">1</span>
            <p className="text-[#00FFF0] font-mono text-xs">SEE THE MATH</p>
          </div>
          <div className="bg-black/50 border border-[#00FFF0]/30 p-3 rounded-lg ml-7">
            <p className="text-white font-mono text-lg text-center font-bold">
              {examples[currentExample].equation}
            </p>
          </div>
        </div>

        {/* Step 2: Find the answer */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-[#00FFF0] text-black font-mono text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">2</span>
            <p className="text-[#00FFF0] font-mono text-xs">TAP THE ANSWER</p>
          </div>
          <div className="flex gap-2 ml-7">
            {['3', examples[currentExample].answer, '7'].map((ans, i) => (
              <div 
                key={i}
                className={`flex-1 py-2 px-3 rounded-lg text-center font-mono text-sm font-bold ${
                  ans === examples[currentExample].answer 
                    ? 'bg-[#00FF7F]/20 border-2 border-[#00FF7F] text-[#00FF7F]' 
                    : 'bg-black/50 border border-white/20 text-white/50'
                }`}
              >
                {ans}
              </div>
            ))}
          </div>
        </div>

        {/* Step 3: Score! */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-[#00FFF0] text-black font-mono text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">3</span>
            <p className="text-[#00FFF0] font-mono text-xs">GET POINTS!</p>
          </div>
          <div className="bg-[#00FF7F]/10 border border-[#00FF7F]/30 p-3 rounded-lg ml-7">
            <p className="text-[#00FF7F] font-mono text-xs text-center">
              ✅ Correct = +100 points
            </p>
            <p className="text-[#FF0040] font-mono text-xs text-center mt-1">
              ❌ Wrong = Crash (solve to recover)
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
                  : 'bg-[#00FFF0]/30'
              }`}
            />
          ))}
        </div>

        {/* Tips */}
        <div className="bg-black/30 border border-[#00FFF0]/20 p-3 rounded-lg mb-6">
          <p className="text-[#00FFF0] font-mono text-[10px] mb-2">💡 TIPS</p>
          <ul className="space-y-1 text-white/60 font-mono text-[10px]">
            <li>• Start with easy addition (1+1 to 5+5)</li>
            <li>• Tap the answer button — no swiping needed!</li>
            <li>• Get consecutive rights for combo bonus</li>
            <li>• Difficulty increases as you go</li>
          </ul>
        </div>

        {/* Controls */}
        <div className="bg-black/30 border border-[#00FFF0]/20 p-3 rounded-lg mb-6">
          <p className="text-[#00FFF0] font-mono text-[10px] mb-2">🎮 CONTROLS</p>
          <div className="text-white/60 font-mono text-[10px] space-y-1">
            <p>📱 <span className="text-[#00FFF0]">Mobile:</span> Tap answer buttons</p>
            <p>🖥️ <span className="text-[#00FFF0]">Desktop:</span> Press 1, 2, or 3 keys</p>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full py-3 font-mono text-sm font-bold tracking-wider
                     bg-[#00FFF0] text-black rounded-lg
                     hover:bg-[#00FFF0]/80
                     transition-all duration-300"
        >
          LET'S GO! 🚀
        </button>
      </div>
    </div>
  );
}
