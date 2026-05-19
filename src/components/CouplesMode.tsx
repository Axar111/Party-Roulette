import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  Heart, 
  ArrowLeft, 
  RotateCcw, 
  Sparkles, 
  Flame, 
  ShieldCheck,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { COUPLES_DATA, CouplesQuestion } from '../data/couples';
import { cn } from '../lib/utils';

type GameState = 'setup' | 'mode-select' | 'playing';

export function CouplesMode() {
  const navigate = useNavigate();
  const [gameState, setGameState] = useState<GameState>('setup');
  const [partner1, setPartner1] = useState('');
  const [partner2, setPartner2] = useState('');
  const [currentLevel, setCurrentLevel] = useState<'casual' | 'adult'>('casual');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [questions, setQuestions] = useState<CouplesQuestion[]>([]);

  const startGame = () => {
    if (partner1.trim() && partner2.trim()) {
      setGameState('mode-select');
    }
  };

  const selectMode = (level: 'casual' | 'adult') => {
    const filtered = COUPLES_DATA.filter(q => q.level === level)
      .sort(() => Math.random() - 0.5);
    setQuestions(filtered);
    setCurrentLevel(level);
    setGameState('playing');
    setCurrentIndex(0);
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Re-shuffle and restart
      const reshuffled = [...questions].sort(() => Math.random() - 0.5);
      setQuestions(reshuffled);
      setCurrentIndex(0);
    }
  };

  const prevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const resetGame = () => {
    setGameState('setup');
    setCurrentIndex(0);
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center gap-4 pt-4">
        <button 
          onClick={gameState === 'setup' ? () => navigate('/') : resetGame}
          className="p-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-zinc-600 dark:text-zinc-400"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-black italic tracking-tighter uppercase leading-none text-zinc-900 dark:text-zinc-100">
            <span className="text-pink-500">Couples</span><br/>Only
          </h1>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {gameState === 'setup' && (
          <motion.div 
            key="setup"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="sleek-card p-8 space-y-6 relative overflow-hidden">
               {/* Romantic Background Orbs */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 rounded-full blur-3xl -mr-16 -mt-16" />
              
              <div className="text-center space-y-1">
                <Heart className="text-pink-500 mx-auto mb-2" fill="currentColor" size={32} />
                <h2 className="text-xl font-bold">The Love Nest</h2>
                <p className="text-xs text-zinc-500">Enter your names to begin the connection</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 ml-4">Player 1</span>
                  <input 
                    type="text" 
                    value={partner1}
                    onChange={(e) => setPartner1(e.target.value)}
                    placeholder="Your Name..."
                    className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl px-5 py-4 focus:border-pink-500 transition-colors dark:text-white font-bold"
                  />
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 ml-4">Player 2</span>
                  <input 
                    type="text" 
                    value={partner2}
                    onChange={(e) => setPartner2(e.target.value)}
                    placeholder="Partner's Name..."
                    className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl px-5 py-4 focus:border-pink-500 transition-colors dark:text-white font-bold"
                  />
                </div>
              </div>
            </div>

            <button 
              disabled={!partner1.trim() || !partner2.trim()}
              onClick={startGame}
              className={cn(
                "w-full py-5 rounded-[32px] font-black uppercase tracking-widest transition-all shadow-xl",
                (partner1.trim() && partner2.trim())
                  ? "bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-pink-500/20 scale-100" 
                  : "bg-zinc-200 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-600 cursor-not-allowed scale-95"
              )}
            >
              CHOOSE VIBE
            </button>
          </motion.div>
        )}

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
                <Sparkles size={80} />
              </div>
              <Sparkles className="text-pink-400 mb-4" size={32} />
              <h3 className="text-2xl font-black italic tracking-tighter uppercase mb-2">Deep Connection</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Thoughtful questions to grow closer and discover more about each other.</p>
            </button>

            <button 
              onClick={() => selectMode('adult')}
              className="group sleek-card p-8 rounded-[40px] text-left relative overflow-hidden transition-all hover:scale-[1.02]"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Flame size={80} />
              </div>
              <Flame className="text-rose-600 mb-4" size={32} />
              <h3 className="text-2xl font-black italic tracking-tighter uppercase mb-2">Intimate Spark</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Spicier prompts focused on desire, physical intimacy, and romance.</p>
            </button>
          </motion.div>
        )}

        {gameState === 'playing' && questions.length > 0 && (
          <motion.div 
            key="playing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="flex justify-between items-center px-4">
                <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase text-zinc-400">Together</span>
                    <span className="text-lg font-black italic text-pink-500">{partner1} & {partner2}</span>
                </div>
                <span className="text-[10px] font-black text-zinc-400 bg-black/5 dark:bg-white/5 px-3 py-1 rounded-full border border-black/5 dark:border-white/10 uppercase">
                    {currentIndex + 1} / {questions.length}
                </span>
            </div>

            <div className="sleek-card p-10 min-h-[450px] flex flex-col items-center justify-center text-center space-y-8 border-2 border-pink-500/20 relative overflow-hidden">
               {/* Background Hearts */}
               <div className="absolute -bottom-10 -left-10 opacity-5 pointer-events-none">
                 <Heart size={200} fill="currentColor" className="text-pink-500" />
               </div>
               
               <div className="w-16 h-16 rounded-3xl bg-pink-500/10 flex items-center justify-center text-pink-500 mb-4">
                 {currentLevel === 'casual' ? <Sparkles size={32} /> : <Flame size={32} />}
               </div>
               
               <AnimatePresence mode="wait">
                 <motion.h2 
                    key={currentIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="text-3xl md:text-4xl font-bold leading-tight text-balance relative z-10"
                 >
                   "{questions[currentIndex].text}"
                 </motion.h2>
               </AnimatePresence>

               <div className="pt-10 flex flex-col w-full gap-4">
                    <button 
                        onClick={nextQuestion}
                        className="w-full py-5 rounded-[32px] bg-gradient-to-r from-pink-500 to-rose-600 text-white font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl"
                    >
                        {currentIndex === questions.length - 1 ? 'RESTART SESSION' : 'NEXT QUESTION'}
                        <ChevronRight size={20} />
                    </button>
                    
                    <div className="flex gap-3">
                        <button 
                            disabled={currentIndex === 0}
                            onClick={prevQuestion}
                            className="flex-1 py-4 bg-black/5 dark:bg-white/5 rounded-2xl flex items-center justify-center gap-2 text-zinc-500 font-bold uppercase text-[10px] tracking-widest border border-black/5 disabled:opacity-30 transition-all"
                        >
                            <ChevronLeft size={16} />
                            BACK
                        </button>
                        <button 
                            onClick={resetGame}
                            className="flex-1 py-4 bg-black/5 dark:bg-white/5 rounded-2xl flex items-center justify-center gap-2 text-zinc-500 font-bold uppercase text-[10px] tracking-widest border border-black/5 transition-all"
                        >
                            <RotateCcw size={16} />
                            EXIT
                        </button>
                    </div>
               </div>
            </div>

            <div className="text-center p-6 bg-pink-500/5 rounded-3xl border border-pink-500/10 border-dashed">
                <p className="text-xs text-pink-600 dark:text-pink-400 font-medium italic">
                    "Love is not about looking at each other, but looking together in the same direction."
                </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
