import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  RotateCcw, 
  Eye, 
  EyeOff, 
  Flame, 
  ShieldCheck,
  ChevronRight,
  Coins,
  Skull
} from 'lucide-react';
import { PARANOIA_DATA, ParanoiaItem } from '../data/paranoia';
import { cn } from '../lib/utils';

type GameState = 'mode-select' | 'playing' | 'flipping' | 'result';

export function Paranoia() {
  const navigate = useNavigate();
  const [gameState, setGameState] = useState<GameState>('mode-select');
  const [currentLevel, setCurrentLevel] = useState<'casual' | 'adult'>('casual');
  const [currentItem, setCurrentItem] = useState<ParanoiaItem | null>(null);
  const [usedIds, setUsedIds] = useState<string[]>([]);
  const [coinResult, setCoinResult] = useState<'heads' | 'tails' | null>(null);

  const selectMode = (level: 'casual' | 'adult') => {
    setCurrentLevel(level);
    setGameState('playing');
    setUsedIds([]);
    nextQuestion(level);
  };

  const nextQuestion = (level = currentLevel) => {
    const available = PARANOIA_DATA.filter(item => 
      item.level === level && !usedIds.includes(item.id)
    );

    if (available.length === 0) {
      setUsedIds([]);
      const all = PARANOIA_DATA.filter(item => item.level === level);
      const random = all[Math.floor(Math.random() * all.length)];
      setCurrentItem(random);
      setUsedIds([random.id]);
    } else {
      const random = available[Math.floor(Math.random() * available.length)];
      setCurrentItem(random);
      setUsedIds([...usedIds, random.id]);
    }
  };

  const flipCoin = () => {
    setGameState('flipping');
    setTimeout(() => {
      const result = Math.random() > 0.5 ? 'heads' : 'tails';
      setCoinResult(result);
      setGameState('result');
    }, 2000);
  };

  const resetGame = () => {
    setGameState('mode-select');
    setUsedIds([]);
    setCurrentItem(null);
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center gap-4 pt-4">
        <button 
          onClick={gameState === 'mode-select' ? () => navigate('/') : resetGame}
          className="p-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-zinc-600 dark:text-zinc-400"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-black italic tracking-tighter uppercase leading-none text-zinc-900 dark:text-zinc-100">
            <span className="text-purple-500">Paranoia</span>
          </h1>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {gameState === 'mode-select' && (
          <motion.div 
            key="mode-select"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="grid grid-cols-1 gap-4"
          >
            <button 
              onClick={() => selectMode('casual')}
              className="group sleek-card p-8 rounded-[40px] text-left relative overflow-hidden transition-all hover:scale-[1.02]"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <ShieldCheck size={80} />
              </div>
              <ShieldCheck className="text-purple-500 mb-4" size={32} />
              <h3 className="text-2xl font-black italic tracking-tighter uppercase mb-2">Social</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Funny personality-based questions.</p>
            </button>

            <button 
              onClick={() => selectMode('adult')}
              className="group sleek-card p-8 rounded-[40px] text-left relative overflow-hidden transition-all hover:scale-[1.02]"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Flame size={80} />
              </div>
              <Flame className="text-pink-500 mb-4" size={32} />
              <h3 className="text-2xl font-black italic tracking-tighter uppercase mb-2">Secret</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Deep secrets and spicy reveals.</p>
            </button>
          </motion.div>
        )}

        {gameState === 'playing' && currentItem && (
          <motion.div 
            key="playing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="sleek-card p-10 min-h-[400px] flex flex-col items-center justify-center text-center space-y-8 border-2 border-purple-500/20">
               <div className="w-16 h-16 rounded-full bg-purple-500/10 text-purple-500 flex items-center justify-center">
                 <EyeOff size={32} />
               </div>
               
               <div className="space-y-4">
                 <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400">
                    Whisper this to someone
                 </span>
                 <h2 className="text-3xl font-black tracking-tight leading-tight uppercase italic">
                   {currentItem.text}
                 </h2>
               </div>

               <div className="pt-8 w-full">
                  <p className="text-xs text-zinc-500 mb-8 max-w-[280px] mx-auto">
                    The receiver must say a name out loud. Then, flip the coin to see if the question is revealed!
                  </p>
                  <button 
                      onClick={flipCoin}
                      className="w-full py-5 rounded-[32px] bg-zinc-900 dark:bg-white text-white dark:text-black font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl"
                  >
                      FLIP THE COIN
                      <Coins size={20} />
                  </button>
               </div>
            </div>
          </motion.div>
        )}

        {gameState === 'flipping' && (
          <motion.div 
            key="flipping"
            className="flex flex-col items-center justify-center min-h-[400px] space-y-8"
          >
            <motion.div 
              animate={{ 
                rotateY: 1800,
                y: [0, -100, 0]
              }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 border-4 border-yellow-200 flex items-center justify-center shadow-2xl"
            >
              <span className="text-white font-black italic text-4xl">$</span>
            </motion.div>
            <h2 className="text-2xl font-black uppercase italic tracking-widest animate-pulse">Flipping...</h2>
          </motion.div>
        )}

        {gameState === 'result' && (
          <motion.div 
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div className={cn(
               "sleek-card p-10 min-h-[450px] flex flex-col items-center justify-center text-center space-y-8 border-4 transition-colors duration-500",
               coinResult === 'heads' ? "border-green-500/40 bg-green-500/5" : "border-zinc-500/20 bg-zinc-500/5"
            )}>
               <div className={cn(
                 "w-24 h-24 rounded-full flex items-center justify-center text-white mb-4",
                 coinResult === 'heads' ? "bg-green-500 shadow-[0_0_30px_rgba(34,197,94,0.4)]" : "bg-zinc-500"
               )}>
                 {coinResult === 'heads' ? <Eye size={48} /> : <EyeOff size={48} />}
               </div>
               
               <div className="space-y-2">
                 <h2 className="text-5xl font-black uppercase italic tracking-tighter">
                   {coinResult === 'heads' ? 'REVEAL!' : 'SECRET'}
                 </h2>
                 <p className="text-sm font-bold opacity-50 uppercase tracking-widest">
                   {coinResult === 'heads' ? 'The question must be told to everyone' : 'The secret stays hidden'}
                 </p>
               </div>

               {coinResult === 'heads' && currentItem && (
                 <motion.div 
                   initial={{ y: 20, opacity: 0 }}
                   animate={{ y: 0, opacity: 1 }}
                   transition={{ delay: 0.5 }}
                   className="p-6 bg-white/10 rounded-2xl border border-white/20 mt-4"
                 >
                    <p className="text-lg font-black italic uppercase leading-tight">{currentItem.text}</p>
                 </motion.div>
               )}

               <div className="pt-8 w-full">
                  <button 
                      onClick={() => {
                        setGameState('playing');
                        nextQuestion();
                      }}
                      className="w-full py-5 rounded-[32px] bg-zinc-900 dark:bg-white text-white dark:text-black font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl"
                  >
                      CONTINUE
                      <ChevronRight size={20} />
                  </button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
