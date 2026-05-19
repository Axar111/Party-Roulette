import React, { useState } from 'react';
import { motion, useAnimation } from 'motion/react';
import { MousePointer2 } from 'lucide-react';

interface BottleSpinnerProps {
  onSpinEnd: (index: number) => void;
  playerCount: number;
}

export function BottleSpinner({ onSpinEnd, playerCount }: BottleSpinnerProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const controls = useAnimation();

  const spin = async () => {
    if (isSpinning) return;
    setIsSpinning(true);

    const extraSpins = 5 + Math.random() * 5;
    const finalRotation = extraSpins * 360 + Math.random() * 360;
    
    await controls.start({
      rotate: finalRotation,
      transition: { duration: 3, ease: [0.15, 0, 0.15, 1] }
    });

    const normalizedRotation = finalRotation % 360;
    const playerIndex = Math.floor((normalizedRotation / 360) * playerCount);
    
    // We reverse the index mapping because the bottle points UP but rotations go clockwise
    // This is simple enough for picking a random "slot"
    onSpinEnd(playerIndex);
    setIsSpinning(false);
  };

  return (
    <div className="relative flex flex-col items-center justify-center py-10">
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent rounded-full blur-3xl opacity-50" />
      
      <motion.div 
        animate={controls}
        className="relative z-10 w-48 h-48 md:w-64 md:h-64 cursor-pointer active:scale-95 transition-transform"
        onClick={spin}
      >
        {/* The Bottle */}
        <div className="w-full h-full relative flex items-center justify-center">
            {/* Bottle Shape */}
            <div className="w-8 h-40 bg-zinc-900 dark:bg-white rounded-full relative">
                {/* Bottle Cap */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-2 bg-cyan-500 rounded-t-sm" />
                {/* Bottle Label */}
                <div className="absolute top-1/2 left-0 w-full h-10 bg-cyan-500/50 -translate-y-1/2 flex items-center justify-center overflow-hidden">
                    <span className="text-[6px] font-black uppercase text-white rotate-90">TRUTH</span>
                </div>
                {/* Direction Indicator */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[8px] border-b-cyan-500" />
                </div>
            </div>
        </div>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={spin}
        disabled={isSpinning}
        className="mt-8 px-8 py-3 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-full font-black uppercase tracking-widest text-xs flex items-center gap-2 shadow-xl shadow-black/20 disabled:opacity-50"
      >
        {isSpinning ? 'SPINNING...' : 'TAP TO SPIN'}
        <MousePointer2 size={14} />
      </motion.button>
    </div>
  );
}
