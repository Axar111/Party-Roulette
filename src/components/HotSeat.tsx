import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  RotateCcw, 
  Flame, 
  Timer,
  ChevronRight,
  TrendingDown,
  Skull,
  Zap,
  Play
} from 'lucide-react';
import { HOT_SEAT_DATA, HotSeatItem } from '../data/hotSeat';
import { cn } from '../lib/utils';

type GameState = 'setup' | 'counting' | 'playing' | 'summary';

export function HotSeat() {
  const navigate = useNavigate();
  const [gameState, setGameState] = useState<GameState>('setup');
  const [currentItem, setCurrentItem] = useState<HotSeatItem | null>(null);
  const [usedIds, setUsedIds] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [countdown, setCountdown] = useState(3);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startGame = () => {
    setGameState('counting');
    setCountdown(3);
    setScore(0);
    setUsedIds([]);
  };

  useEffect(() => {
    if (gameState === 'counting') {
      const timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setGameState('playing');
            setTimeLeft(30);
            nextQuestion();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [gameState]);

  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            setGameState('summary');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timerRef.current!);
    }
  }, [gameState, timeLeft]);

  const nextQuestion = () => {
    const available = HOT_SEAT_DATA.filter(item => !usedIds.includes(item.id));
    if (available.length === 0) {
      setUsedIds([]);
      const random = HOT_SEAT_DATA[Math.floor(Math.random() * HOT_SEAT_DATA.length)];
      setCurrentItem(random);
      setUsedIds([random.id]);
    } else {
      const random = available[Math.floor(Math.random() * available.length)];
      setCurrentItem(random);
      setUsedIds([...usedIds, random.id]);
    }
    setScore(prev => prev + 1);
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center gap-4 pt-4">
        <button 
          onClick={() => navigate('/')}
          className="p-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-zinc-600 dark:text-zinc-400"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-black italic tracking-tighter uppercase leading-none text-zinc-900 dark:text-zinc-100">
            <span className="text-red-500">Hot</span><br/>Seat
          </h1>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {gameState === 'setup' && (
          <motion.div 
            key="setup"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="sleek-card p-10 min-h-[450px] flex flex-col items-center justify-center text-center space-y-8"
          >
            <div className="w-24 h-24 rounded-[40px] bg-red-500/10 text-red-500 flex items-center justify-center animate-pulse">
                <Flame size={48} />
            </div>
            <div className="space-y-2">
                <h2 className="text-3xl font-black italic tracking-tighter uppercase">Interrogation</h2>
                <p className="text-sm text-zinc-500 max-w-[280px]">
                    Answer as many questions as you can in 30 seconds. No hesitating!
                </p>
            </div>
            <button 
              onClick={startGame}
              className="w-full py-5 rounded-[32px] bg-red-500 text-white font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-red-500/20"
            >
              I'M READY
              <Play size={20} fill="currentColor" />
            </button>
          </motion.div>
        )}

        {gameState === 'counting' && (
          <motion.div 
            key="counting"
            initial={{ opacity: 0, scale: 2 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center min-h-[450px]"
          >
            <motion.span 
              key={countdown}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1.5, opacity: 1 }}
              exit={{ scale: 2, opacity: 0 }}
              className="text-9xl font-black italic text-gradient-cyan"
            >
              {countdown}
            </motion.span>
          </motion.div>
        )}

        {gameState === 'playing' && currentItem && (
          <motion.div 
            key="playing"
            className="space-y-6"
          >
            <div className="flex justify-between items-center px-4">
                <div className="flex items-center gap-2">
                    <Timer size={18} className="text-red-500" />
                    <span className={cn(
                        "text-2xl font-black italic",
                        timeLeft < 10 ? "text-red-500 animate-pulse" : "text-zinc-900 dark:text-white"
                    )}>{timeLeft}s</span>
                </div>
                <div className="text-right">
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Answered</span>
                    <div className="text-xl font-black text-cyan-500 italic">{score - 1}</div>
                </div>
            </div>

            <div className="sleek-card p-10 min-h-[350px] flex flex-col items-center justify-center text-center space-y-8 border-4 border-red-500 animate-in fade-in zoom-in duration-300">
               <motion.h2 
                 key={currentItem.id}
                 initial={{ y: 20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 className="text-4xl font-black italic tracking-tight leading-none uppercase"
               >
                 {currentItem.text}
               </motion.h2>

               <div className="pt-8 w-full border-t border-black/5">
                  <button 
                      onClick={nextQuestion}
                      className="w-full py-5 rounded-[32px] bg-zinc-900 dark:bg-white text-white dark:text-black font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl"
                  >
                      ANSWERED!
                      <ChevronRight size={20} />
                  </button>
               </div>
            </div>

            <div className="flex bg-red-500/10 p-4 rounded-3xl border border-red-500/20">
                <Skull className="text-red-500 mr-3 flex-shrink-0" size={20} />
                <p className="text-[10px] font-black uppercase tracking-widest text-red-600/80 leading-relaxed">
                    If you pause for more than 3 seconds or refuse to answer, the group can demand a penalty drink!
                </p>
            </div>
          </motion.div>
        )}

        {gameState === 'summary' && (
          <motion.div 
            key="summary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="sleek-card p-10 min-h-[450px] flex flex-col items-center justify-center text-center space-y-8 bg-gradient-to-b from-red-500/10 to-transparent"
          >
            <div className="space-y-2">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-red-500">Interrogation Complete</span>
                <h2 className="text-6xl font-black italic tracking-tighter uppercase leading-none">
                    {score - 1}
                </h2>
                <p className="text-xl font-bold opacity-50 uppercase tracking-tighter italic">Questions Survived</p>
            </div>

            <div className="w-full space-y-4">
                <button 
                    onClick={startGame}
                    className="w-full py-5 rounded-[32px] bg-red-500 text-white font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl"
                >
                    RETRY HOT SEAT
                    <RotateCcw size={20} />
                </button>
                <button 
                   onClick={() => navigate('/')}
                   className="text-[10px] font-black uppercase tracking-widest text-zinc-400"
                >
                   Return to Menu
                </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
