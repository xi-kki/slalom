import { useState, useEffect, useRef, useCallback } from 'react';
import { SlalomEngine } from './game/engine';
import { audio } from './game/audio';
import Landing from './components/Landing';
import GameCanvas from './components/GameCanvas';
import GameUI from './components/GameUI';
import GameOver from './components/GameOver';
import Tutorial from './components/Tutorial';

type AppPhase = 'landing' | 'playing' | 'gameover';

function App() {
  const [phase, setPhase] = useState<AppPhase>('landing');
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [distance, setDistance] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [currentEquation, setCurrentEquation] = useState('');
  const [laneAnswers, setLaneAnswers] = useState<string[]>(['', '', '']);
  const [crashed, setCrashed] = useState(false);
  const [penaltyMode, setPenaltyMode] = useState(false);
  const [perfectCount, setPerfectCount] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    try {
      const saved = localStorage.getItem('slalom-highscore');
      return saved ? parseInt(saved) : 0;
    } catch {
      return 0;
    }
  });
  const [showTutorial, setShowTutorial] = useState(() => {
    try {
      return !localStorage.getItem('slalom-tutorial-seen');
    } catch {
      return true;
    }
  });

  const engineRef = useRef<SlalomEngine | null>(null);
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);

  // Initialize engine
  useEffect(() => {
    engineRef.current = new SlalomEngine();
  }, []);

  // Game loop - optimized with requestAnimationFrame
  useEffect(() => {
    if (phase !== 'playing' || !engineRef.current) return;

    const engine = engineRef.current;
    let lastTime = performance.now();
    let animId: number;
    let updateCounter = 0;

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05); // Cap delta time
      lastTime = now;

      engine.update(dt);

      // Throttle React state updates to every 2 frames for performance
      updateCounter++;
      if (updateCounter % 2 === 0) {
        setScore(engine.score);
        setCombo(engine.combo);
        setDistance(Math.floor(engine.distance));
        setSpeed(engine.speed);
        setCrashed(engine.player.crashing);
        setPenaltyMode(!!engine.penaltyEquation);
        setPerfectCount(engine.perfectCount);

        if (engine.currentEquation) {
          setCurrentEquation(engine.currentEquation.display);
          setLaneAnswers(engine.currentEquation.candidates.map(c => c.display));
        }

        if (engine.penaltyEquation) {
          setCurrentEquation(engine.penaltyEquation.display);
          setLaneAnswers(engine.penaltyEquation.candidates.map(c => c.display));
        }
      }

      if (engine.phase === 'gameover') {
        audio.playGameOver();
        if (engine.score > highScore) {
          setHighScore(engine.score);
          try {
            localStorage.setItem('slalom-highscore', engine.score.toString());
          } catch {}
        }
        setPhase('gameover');
        return;
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [phase, highScore]);

  // Answer handler for UI buttons
  const handleAnswer = useCallback((lane: number) => {
    if (!engineRef.current) return;
    const engine = engineRef.current;
    audio.resume();
    
    if (penaltyMode) {
      const correct = engine.solvePenalty(lane);
      if (correct) {
        setPenaltyMode(false);
        audio.playRecover();
      } else {
        audio.playCrash();
      }
    } else {
      // Direct answer - check if correct
      const eq = engine.currentEquation;
      if (eq) {
        const chosen = eq.candidates[lane];
        if (chosen.value === eq.answer.value) {
          // Correct! Move player to that lane and score
          engine.player.lane = lane;
          engine.score += 100 * Math.ceil(engine.speed);
          engine.combo++;
          engine.gatesCleared++;
          engine.addShake(4, 0.2);
          engine.particles.emitGateClear(engine.playerX, engine.height * 0.85);
          
          // Sound effects
          audio.playCorrect();
          if (engine.combo > 1) audio.playCombo(engine.combo);
          
          // Clear gates
          for (const g of engine.gates) {
            g.alive = false;
            g.smashed = true;
          }
        } else {
          // Wrong - crash
          engine.doCrash();
          audio.playCrash();
        }
      }
    }
  }, [penaltyMode]);

  // Keyboard controls
  useEffect(() => {
    if (phase !== 'playing' || !engineRef.current) return;

    const handleKey = (e: KeyboardEvent) => {
      const engine = engineRef.current!;
      if (engine.phase !== 'playing') return;
      
      if (penaltyMode) {
        if (e.key === '1' || e.key === 'ArrowLeft') {
          handleAnswer(0);
        } else if (e.key === '2' || e.key === 'ArrowDown' || e.key === ' ') {
          handleAnswer(1);
        } else if (e.key === '3' || e.key === 'ArrowRight') {
          handleAnswer(2);
        }
      } else {
        // Movement only when no equation showing
        if (!engine.currentEquation) {
          if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
            engine.movePlayer(-1);
          } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
            engine.movePlayer(1);
          }
        } else {
          // Answer with number keys when equation is showing
          if (e.key === '1') handleAnswer(0);
          else if (e.key === '2') handleAnswer(1);
          else if (e.key === '3') handleAnswer(2);
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [phase, penaltyMode, handleAnswer]);

  // Touch controls - swipe only for movement when no equation
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (phase !== 'playing') return;
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY, time: Date.now() };
  }, [phase]);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    if (phase !== 'playing' || !engineRef.current || !touchStartRef.current) return;
    const engine = engineRef.current;
    if (engine.phase !== 'playing') return;
    
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dt = Date.now() - touchStartRef.current.time;
    
    touchStartRef.current = null;

    // Only allow swipe movement when NO equation is showing
    // Answers are handled by the button taps in GameUI
    if (!penaltyMode && !engine.currentEquation) {
      const minSwipeDistance = 30;
      const maxSwipeTime = 300;
      
      if (Math.abs(dx) > minSwipeDistance && dt < maxSwipeTime) {
        engine.movePlayer(dx > 0 ? 1 : -1);
      }
    }
  }, [phase, penaltyMode]);

  const startGame = useCallback(() => {
    audio.resume();
    audio.playClick();
    
    // Show tutorial on first play
    if (showTutorial) {
      return; // Tutorial will handle starting the game
    }
    if (engineRef.current) {
      engineRef.current.resize(window.innerWidth, window.innerHeight);
      engineRef.current.init();
      setPhase('playing');
      setScore(0);
      setCombo(0);
      setDistance(0);
      setSpeed(1);
      setCrashed(false);
      setPenaltyMode(false);
      setPerfectCount(0);
    }
  }, [showTutorial]);

  const handleTutorialClose = useCallback(() => {
    try {
      localStorage.setItem('slalom-tutorial-seen', 'true');
    } catch {}
    setShowTutorial(false);
    // Start game after tutorial
    if (engineRef.current) {
      engineRef.current.resize(window.innerWidth, window.innerHeight);
      engineRef.current.init();
      setPhase('playing');
      setScore(0);
      setCombo(0);
      setDistance(0);
      setSpeed(1);
      setCrashed(false);
      setPenaltyMode(false);
      setPerfectCount(0);
    }
  }, []);

  const handleResize = useCallback(() => {
    if (engineRef.current && phase === 'playing') {
      engineRef.current.resize(window.innerWidth, window.innerHeight);
    }
  }, [phase]);

  useEffect(() => {
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [handleResize]);

  return (
    <div 
      className="w-screen h-screen bg-[#000005] overflow-hidden relative select-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      style={{ touchAction: 'none' }}
    >
      {showTutorial && (
        <Tutorial onClose={handleTutorialClose} />
      )}

      {phase === 'landing' && !showTutorial && (
        <Landing onStart={startGame} highScore={highScore} onHelp={() => setShowTutorial(true)} />
      )}

      {phase === 'playing' && (
        <>
          <GameCanvas engine={engineRef.current!} />
          <GameUI 
            score={score}
            combo={combo}
            distance={distance}
            speed={speed}
            equation={currentEquation}
            laneAnswers={laneAnswers}
            crashed={crashed}
            penaltyMode={penaltyMode}
            difficulty={Math.min(6, 1 + Math.floor(distance / 500))}
            onAnswer={handleAnswer}
          />
        </>
      )}

      {phase === 'gameover' && (
        <GameOver 
          score={score}
          distance={distance}
          perfectCount={perfectCount}
          highScore={highScore}
          onRestart={startGame}
          onMenu={() => setPhase('landing')}
        />
      )}
    </div>
  );
}

export default App;
