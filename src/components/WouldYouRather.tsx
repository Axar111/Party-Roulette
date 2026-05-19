import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  RotateCcw, 
  Split, 
  Flame, 
  ShieldCheck,
  ChevronRight,
  TrendingUp,
  Zap,
  Target
} from 'lucide-react';
import { WOULD_YOU_RATHER_DATA, WouldYouRatherItem } from '../data/wouldYouRather';
import { cn } from '../lib/utils';

type GameState = 'mode-select' | 'playing';

export function WouldYouRather() {
  const navigate = useNavigate();
  const [gameState, setGameState] = useState<GameState>('mode-select');
  const [currentLevel, setCurrentLevel] = useState<'casual' | 'adult'>('casual');
  const [currentItem, setCurrentItem] = useState<WouldYouRatherItem | null>(null);
  const [usedIds, setUsedIds] = useState<string[]>([]);
  const [count, setCount] = useState(0);

  const selectMode = (level: 'casual' | 'adult') => {
    setCurrentLevel(level);
    setGameState('playing');
    setUsedIds([]);
    setCount(0);
    nextQuestion(level);
  };

  const nextQuestion = (level = currentLevel) => {
    const available = WOULD_YOU_RATHER_DATA.filter(item => 
      item.level === level && !usedIds.includes(item.id)
    );

    if (available.length === 0) {
      setUsedIds([]);
      const all = WOULD_YOU_RATHER_DATA.filter(item => item.level === level);
      const random = all[Math.floor(Math.random() * all.length)];
      setCurrentItem(random);
      setUsedIds([random.id]);
    } else {
      const random = available[Math.floor(Math.random() * available.length)];
      setCurrentItem(random);
      setUsedIds([...usedIds, random.id]);
    }
    setCount(prev => prev + 1);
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
            <span className="text-gradient-cyan">Would You</span><br/>Rather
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
              <ShieldCheck className="text-blue-500 mb-4" size={32} />
              <h3 className="text-2xl font-black italic tracking-tighter uppercase mb-2">Classic</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Funny and impossible choices for everyone.</p>
            </button>

            <button 
              onClick={() => selectMode('adult')}
              className="group sleek-card p-8 rounded-[40px] text-left relative overflow-hidden transition-all hover:scale-[1.02]"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Flame size={80} />
              </div>
              <Flame className="text-red-500 mb-4" size={32} />
              <h3 className="text-2xl font-black italic tracking-tighter uppercase mb-2">Wild</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Bold and juicy choices for a wild night.</p>
            </button>
          </motion.div>
        )}

        {gameState === 'playing' && currentItem && (
          <motion.div 
            key="playing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="relative min-h-[500px] flex flex-col gap-4">
               {/* Option A */}
               <motion.button
                 key={`a-${currentItem.id}`}
                 initial={{ x: -50, opacity: 0 }}
                 animate={{ x: 0, opacity: 1 }}
                 className="flex-1 sleek-card p-8 rounded-[32px] text-center flex flex-col items-center justify-center space-y-4 border-2 border-blue-500/20 hover:border-blue-500/50 transition-all group"
               >
                 <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center font-black italic text-lg mb-2">A</div>
                 <h3 className="text-2xl font-bold uppercase tracking-tight leading-tight">{currentItem.optionA}</h3>
               </motion.button>

               {/* VS Divider */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                 <div className="w-14 h-14 rounded-full bg-zinc-900 border-4 border-white dark:border-zinc-900 flex items-center justify-center text-white font-black italic text-xl shadow-xl">
                   VS
                 </div>
               </div>

               {/* Option B */}
               <motion.button
                 key={`b-${currentItem.id}`}
                 initial={{ x: 50, opacity: 0 }}
                 animate={{ x: 0, opacity: 1 }}
                 className="flex-1 sleek-card p-8 rounded-[32px] text-center flex flex-col items-center justify-center space-y-4 border-2 border-red-500/20 hover:border-red-500/50 transition-all group"
               >
                 <div className="w-10 h-10 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center font-black italic text-lg mb-2">B</div>
                 <h3 className="text-2xl font-bold uppercase tracking-tight leading-tight">{currentItem.optionB}</h3>
               </motion.button>
            </div>

            <div className="pt-4 flex flex-col w-full gap-4">
                <button 
                    onClick={() => nextQuestion()}
                    className="w-full py-5 rounded-[32px] bg-zinc-900 dark:bg-white text-white dark:text-black font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl"
                >
                    NEXT CHOICE
                    <Zap size={20} />
                </button>
                
                <div className="text-center">
                   <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
                      Everyone votes for their choice at the same time!
                   </p>
                </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
