import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  RotateCcw, 
  Users, 
  Flame, 
  ShieldCheck,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { MOST_LIKELY_TO_DATA, MostLikelyToItem } from '../data/mostLikelyTo';
import { cn } from '../lib/utils';

type GameState = 'mode-select' | 'playing';

export function MostLikelyTo() {
  const navigate = useNavigate();
  const [gameState, setGameState] = useState<GameState>('mode-select');
  const [currentLevel, setCurrentLevel] = useState<'casual' | 'adult'>('casual');
  const [currentItem, setCurrentItem] = useState<MostLikelyToItem | null>(null);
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
    const available = MOST_LIKELY_TO_DATA.filter(item => 
      item.level === level && !usedIds.includes(item.id)
    );

    if (available.length === 0) {
      setUsedIds([]);
      const all = MOST_LIKELY_TO_DATA.filter(item => item.level === level);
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
            <span className="text-gradient-cyan">Most Likely</span><br/>To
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
              <ShieldCheck className="text-cyan-500 mb-4" size={32} />
              <h3 className="text-2xl font-black italic tracking-tighter uppercase mb-2">Friends</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Funny scenarios for a chill group vibe.</p>
            </button>

            <button 
              onClick={() => selectMode('adult')}
              className="group sleek-card p-8 rounded-[40px] text-left relative overflow-hidden transition-all hover:scale-[1.02]"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Flame size={80} />
              </div>
              <Flame className="text-orange-500 mb-4" size={32} />
              <h3 className="text-2xl font-black italic tracking-tighter uppercase mb-2">Spicy</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Exposing the group's wild side.</p>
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
            <div className="sleek-card p-10 min-h-[450px] flex flex-col items-center justify-center text-center space-y-8 border-2 border-orange-500/20 relative overflow-hidden">
               {/* Background Decorative Element */}
               <div className={cn(
                 "absolute -top-10 -right-10 w-40 h-40 rounded-full blur-[80px]",
                 currentLevel === 'casual' ? "bg-cyan-500/10" : "bg-orange-500/10"
               )} />

               <div className={cn(
                 "w-20 h-20 rounded-full flex items-center justify-center mb-4 transition-transform hover:scale-110",
                 currentLevel === 'casual' ? "bg-cyan-500/10 text-cyan-500" : "bg-orange-500/10 text-orange-500"
               )}>
                 <Users size={40} />
               </div>
               
               <div className="space-y-4 relative z-10">
                 <span className={cn(
                   "text-xs font-black uppercase tracking-[0.5em]",
                   currentLevel === 'casual' ? "text-cyan-500" : "text-orange-500"
                 )}>
                   Scenario #{count}
                 </span>
                 <motion.h2 
                    key={currentItem.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-3xl md:text-5xl font-black tracking-tighter leading-tight text-balance uppercase italic"
                 >
                   {currentItem.text}
                 </motion.h2>
               </div>

               <div className="pt-10 flex flex-col w-full gap-4 relative z-10">
                    <div className="flex bg-black/5 dark:bg-white/5 p-4 rounded-3xl border border-black/5 mb-2">
                         <TrendingUp className="text-zinc-400 mr-3" size={18} />
                         <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500 text-left leading-relaxed">
                            Count down 3, 2, 1... Then everyone points at who they think fits best!
                         </p>
                    </div>
                    
                    <button 
                        onClick={() => nextQuestion()}
                        className="w-full py-5 rounded-[32px] bg-zinc-900 dark:bg-white text-white dark:text-black font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl"
                    >
                        NEXT SCENARIO
                        <ChevronRight size={20} />
                    </button>
                    
                    <button 
                       onClick={resetGame}
                       className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 hover:text-zinc-600 transition-colors"
                    >
                       Change Category
                    </button>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div className="p-4 bg-black/5 dark:bg-white/5 rounded-2xl text-center border border-black/5">
                  <span className="block text-[8px] font-black uppercase opacity-50 mb-1">Session</span>
                  <span className="text-lg font-black italic">{count} Played</span>
               </div>
               <div className="p-4 bg-black/5 dark:bg-white/5 rounded-2xl text-center border border-black/5">
                  <span className="block text-[8px] font-black uppercase opacity-50 mb-1">Mode</span>
                  <span className={cn(
                    "text-lg font-black italic uppercase",
                    currentLevel === 'adult' ? "text-orange-500" : "text-cyan-500"
                  )}>{currentLevel}</span>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
