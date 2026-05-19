import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  RotateCcw, 
  Beer, 
  Dices,
  ChevronRight,
  Droplets
} from 'lucide-react';
import { DRINK_ROULETTE_DATA, DrinkRule } from '../data/drinkRoulette';
import { cn } from '../lib/utils';

export function DrinkRoulette() {
  const navigate = useNavigate();
  const [currentRule, setCurrentRule] = useState<DrinkRule | null>(null);
  const [usedIds, setUsedIds] = useState<string[]>([]);
  const [count, setCount] = useState(0);

  const nextRule = () => {
    const available = DRINK_ROULETTE_DATA.filter(item => !usedIds.includes(item.id));

    if (available.length === 0) {
      setUsedIds([]);
      const random = DRINK_ROULETTE_DATA[Math.floor(Math.random() * DRINK_ROULETTE_DATA.length)];
      setCurrentRule(random);
      setUsedIds([random.id]);
    } else {
      const random = available[Math.floor(Math.random() * available.length)];
      setCurrentRule(random);
      setUsedIds([...usedIds, random.id]);
    }
    setCount(prev => prev + 1);
  };

  if (!currentRule && count === 0) {
    nextRule();
  }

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
            <span className="text-amber-500">Drink</span><br/>Roulette
          </h1>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {currentRule && (
          <motion.div 
            key="playing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="sleek-card p-10 min-h-[450px] flex flex-col items-center justify-center text-center space-y-8 border-2 border-amber-500/20 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-amber-500/20">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    key={count}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-amber-500"
                  />
               </div>

               <div className="w-24 h-24 rounded-[32px] bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform">
                 <Beer size={48} />
               </div>
               
               <div className="space-y-4 relative z-10">
                 <div className="flex items-center justify-center gap-2">
                    <Droplets size={14} className="text-amber-500" />
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400">
                      Bottoms Up
                    </span>
                 </div>
                 
                 <motion.h2 
                    key={currentRule.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-3xl md:text-4xl font-black tracking-tight leading-tight text-balance uppercase"
                 >
                   "{currentRule.text}"
                 </motion.h2>

                 {currentRule.sips > 0 && (
                   <div className="inline-flex flex-col items-center gap-1 mt-4">
                      <span className="text-4xl font-black text-amber-500 italic">{currentRule.sips}</span>
                      <span className="text-[10px] font-black uppercase tracking-widest text-amber-500/50">Sips to take</span>
                   </div>
                 )}
               </div>

               <div className="pt-10 flex flex-col w-full gap-4 relative z-10">
                    <button 
                        onClick={nextRule}
                        className="w-full py-5 rounded-[32px] bg-gradient-to-r from-amber-500 to-orange-600 text-white font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-amber-500/20"
                    >
                        ROLL THE DICE
                        <Dices size={20} />
                    </button>
                    
                    <button 
                        onClick={() => navigate('/')}
                        className="flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-zinc-600 transition-colors"
                    >
                        <RotateCcw size={14} />
                        EXIT GAME
                    </button>
               </div>
            </div>

            <div className="p-6 bg-black/5 dark:bg-white/5 rounded-3xl border border-dashed border-black/10 text-center">
                <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest leading-relaxed">
                    Always drink responsibly. You can always skip a round or substitute with water!
                </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
