import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  RotateCcw, 
  Hand, 
  Flame, 
  ShieldCheck,
  CheckCircle2,
  XCircle,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react';
import { NEVER_HAVE_I_EVER_DATA, NeverHaveIEverItem } from '../data/neverHaveIEver';
import { cn } from '../lib/utils';

type GameState = 'mode-select' | 'playing';

export function NeverHaveIEver() {
  const navigate = useNavigate();
  const [gameState, setGameState] = useState<GameState>('mode-select');
  const [currentLevel, setCurrentLevel] = useState<'casual' | 'adult'>('casual');
  const [currentItem, setCurrentItem] = useState<NeverHaveIEverItem | null>(null);
  const [history, setHistory] = useState<NeverHaveIEverItem[]>([]);
  const [usedIds, setUsedIds] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState<'have' | 'havent' | null>(null);

  const selectMode = (level: 'casual' | 'adult') => {
    setCurrentLevel(level);
    setGameState('playing');
    setScore(0);
    setUsedIds([]);
    nextQuestion(level);
  };

  const nextQuestion = (level = currentLevel) => {
    setShowFeedback(null);
    const available = NEVER_HAVE_I_EVER_DATA.filter(item => 
      item.level === level && !usedIds.includes(item.id)
    );

    if (available.length === 0) {
      // Reset if all questions used
      setUsedIds([]);
      const all = NEVER_HAVE_I_EVER_DATA.filter(item => item.level === level);
      const random = all[Math.floor(Math.random() * all.length)];
      setCurrentItem(random);
      setUsedIds([random.id]);
    } else {
      const random = available[Math.floor(Math.random() * available.length)];
      setCurrentItem(random);
      setUsedIds([...usedIds, random.id]);
    }

    if (currentItem) {
        setHistory([currentItem, ...history].slice(0, 5));
    }
  };

  const handleChoice = (have: boolean) => {
    setShowFeedback(have ? 'have' : 'havent');
    if (have) {
      setScore(prev => prev + 1);
    }
    
    // Auto advance after a short delay or stay to show feedback
    setTimeout(() => {
      nextQuestion();
    }, 1500);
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
            <span className="text-gradient-cyan">Never Have</span><br/>I Ever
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
              <h3 className="text-2xl font-black italic tracking-tighter uppercase mb-2">Casual</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Lighthearted and relatable statements for friends and family.</p>
            </button>

            <button 
              onClick={() => selectMode('adult')}
              className="group sleek-card p-8 rounded-[40px] text-left relative overflow-hidden transition-all hover:scale-[1.02]"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Flame size={80} />
              </div>
              <Flame className="text-pink-500 mb-4" size={32} />
              <h3 className="text-2xl font-black italic tracking-tighter uppercase mb-2">18+ Mode</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Edgy, suggestive, and spicy statements for adults.</p>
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
            <div className="sleek-card p-10 min-h-[450px] flex flex-col items-center justify-center text-center space-y-8 border-2 border-cyan-500/20 relative overflow-hidden">
               {/* Background Decorative Element */}
               <div className={cn(
                 "absolute -top-10 -right-10 w-40 h-40 rounded-full blur-[80px]",
                 currentLevel === 'casual' ? "bg-cyan-500/10" : "bg-pink-500/10"
               )} />

               <div className={cn(
                 "w-20 h-20 rounded-full flex items-center justify-center mb-4",
                 currentLevel === 'casual' ? "bg-cyan-500/10 text-cyan-500" : "bg-pink-500/10 text-pink-500"
               )}>
                 <Hand size={40} />
               </div>
               
               <div className="space-y-4 relative z-10">
                 <span className={cn(
                   "text-xs font-black uppercase tracking-[0.5em]",
                   currentLevel === 'casual' ? "text-cyan-500" : "text-pink-500"
                 )}>
                   {currentLevel === 'casual' ? 'DRINK IF YOU HAVE' : 'TAKE A SHOT IF YOU HAVE'}
                 </span>
                 <h2 className="text-3xl md:text-4xl font-bold leading-tight text-balance">
                   "{currentItem.text}"
                 </h2>
                 {showFeedback && (
                   <motion.div
                     initial={{ scale: 0, opacity: 0 }}
                     animate={{ scale: 1, opacity: 1 }}
                     className={cn(
                       "mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest",
                       showFeedback === 'have' ? "bg-green-500/20 text-green-500" : "bg-red-500/20 text-red-500"
                     )}
                   >
                     {showFeedback === 'have' ? <ThumbsUp size={14} /> : <ThumbsDown size={14} />}
                     {showFeedback === 'have' ? 'ADMITTED!' : 'CLEAN!'}
                   </motion.div>
                 )}
               </div>

               <div className="pt-10 flex flex-col w-full gap-3">
                    <button 
                        onClick={() => nextQuestion()}
                        disabled={!!showFeedback}
                        className="w-full py-5 rounded-[32px] bg-zinc-900 dark:bg-white text-white dark:text-black font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl disabled:opacity-50"
                    >
                        SKIP / NEXT
                        <RotateCcw size={18} />
                    </button>
                    
                    <div className="flex gap-3 mt-2">
                        <button 
                          onClick={() => handleChoice(true)}
                          disabled={!!showFeedback}
                          className={cn(
                            "flex-1 py-4 bg-black/5 dark:bg-white/5 rounded-2xl flex flex-col items-center gap-1 transition-all disabled:opacity-30",
                            showFeedback === 'have' ? "bg-green-500/20 border-green-500/50" : "hover:bg-green-500/10 border border-transparent"
                          )}
                        >
                            <CheckCircle2 size={18} className="text-green-500" />
                            <span className="text-[10px] font-black uppercase opacity-50">I Have</span>
                        </button>
                        <button 
                          onClick={() => handleChoice(false)}
                          disabled={!!showFeedback}
                          className={cn(
                            "flex-1 py-4 bg-black/5 dark:bg-white/5 rounded-2xl flex flex-col items-center gap-1 transition-all disabled:opacity-30",
                            showFeedback === 'havent' ? "bg-red-500/20 border-red-500/50" : "hover:bg-red-500/10 border border-transparent"
                          )}
                        >
                            <XCircle size={18} className="text-red-500" />
                            <span className="text-[10px] font-black uppercase opacity-50">I Haven't</span>
                        </button>
                    </div>
               </div>
            </div>

            <div className="flex items-center justify-between px-6 py-4 bg-black/5 dark:bg-white/5 rounded-3xl border border-dashed border-black/10 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Your Wildness Score:</span>
                  <span className="text-lg font-black text-gradient-cyan">{score}</span>
                </div>
                <p className="text-[10px] text-zinc-500 font-medium italic">
                    Keep it real!
                </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
