import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Play, Flame, Brain, Laugh, Skull, Zap, ArrowRight, Sparkles, Hand, Heart, Users, Beer, Split, EyeOff, Timer } from 'lucide-react';
import { Category } from '../types/game';
import { cn } from '../lib/utils';

const MODES = [
  { id: 'daily', label: 'Daily Mix', icon: <Sparkles className="text-cyan-400" />, color: 'from-cyan-400/20 to-fuchsia-400/20', border: 'border-cyan-400/30' },
  { id: 'classic', label: 'Classic', icon: <Play className="text-blue-500" />, color: 'from-blue-500/20 to-indigo-500/20', border: 'border-blue-500/30' },
  { id: 'party', label: 'Party', icon: <Flame className="text-orange-500" />, color: 'from-orange-500/20 to-pink-500/20', border: 'border-orange-500/30' },
  { id: 'funny', label: 'Funny', icon: <Laugh className="text-yellow-500" />, color: 'from-yellow-500/20 to-amber-500/20', border: 'border-yellow-500/30' },
  { id: 'deep', label: 'Deep', icon: <Brain className="text-purple-500" />, color: 'from-purple-500/20 to-blue-500/20', border: 'border-purple-500/30' },
  { id: 'extreme', label: 'Extreme', icon: <Skull className="text-red-500" />, color: 'from-red-500/20 to-orange-500/20', border: 'border-red-500/30' },
  { id: 'adult', label: '18+', icon: <Zap className="text-pink-600" />, color: 'from-pink-600/20 to-purple-600/20', border: 'border-pink-600/30' },
];

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="space-y-8 pb-10">
      <div className="flex justify-between items-center pt-4">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl font-black italic tracking-tighter leading-none"
          >
            <span className="text-gradient-cyan">PARTY</span>
            <br />
            <span className="text-zinc-900 dark:text-zinc-100">ROULETTE</span>
          </motion.h1>
        </div>
      </div>

      {/* Featured Question Card */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="relative overflow-hidden rounded-[40px] p-8 sleek-card group cursor-pointer"
        onClick={() => navigate('/would-you-rather')}
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-cyan-500"></div>
        <div className="absolute top-0 right-0 p-6">
          <Split className="text-cyan-400 opacity-20 group-hover:opacity-40 transition-opacity" size={64} />
        </div>
        <span className="text-cyan-600 dark:text-cyan-400 text-[10px] font-black tracking-[0.2em] uppercase mb-4 block">New Game Mode</span>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white leading-tight relative z-10 max-w-[80%]">
          Try the new <span className="text-cyan-600 dark:text-cyan-400 italic">Would You Rather</span> and see how your friends vote!
        </h2>
        <div className="mt-6 flex items-center gap-2 text-cyan-600 dark:text-cyan-400 text-xs font-black tracking-widest uppercase">
          <span>Start Now</span>
          <ArrowRight size={14} />
        </div>
      </motion.div>

      {/* Apps & Mini Games Section */}
      <div className="space-y-4">
        <h3 className="text-[10px] font-black tracking-[0.3em] uppercase text-zinc-500 dark:text-zinc-400 ml-2">Mini Games</h3>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/would-you-rather')}
          className="w-full relative overflow-hidden rounded-[32px] p-6 sleek-card group flex items-center gap-6"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Split size={48} className="text-blue-500" />
          </div>
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
            <Split size={32} />
          </div>
          <div className="flex-1 text-left">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="text-xl font-black italic tracking-tighter uppercase">Would You Rather</h4>
              <span className="bg-blue-500 text-white text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter">Popular</span>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">Tough choices for tough friends.</p>
          </div>
          <div className="w-10 h-10 rounded-full border border-black/5 dark:border-white/10 flex items-center justify-center">
            <ArrowRight size={18} className="text-blue-500" />
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/paranoia')}
          className="w-full relative overflow-hidden rounded-[32px] p-6 sleek-card group flex items-center gap-6 border-2 border-purple-500/10"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <EyeOff size={48} className="text-purple-500" />
          </div>
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-700 flex items-center justify-center text-white shadow-lg shadow-purple-500/20 group-hover:rotate-12 transition-transform">
            <EyeOff size={32} />
          </div>
          <div className="flex-1 text-left">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="text-xl font-black italic tracking-tighter uppercase">Paranoia</h4>
              <span className="bg-purple-500 text-white text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter">New Game</span>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">Whisper secrets and flip for the reveal.</p>
          </div>
          <div className="w-10 h-10 rounded-full border border-black/5 dark:border-white/10 flex items-center justify-center">
            <ArrowRight size={18} className="text-purple-500" />
          </div>
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/truth-or-dare')}
          className="w-full relative overflow-hidden rounded-[32px] p-6 sleek-card group flex items-center gap-6"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Flame size={48} className="text-pink-500" />
          </div>
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 group-hover:rotate-6 transition-transform">
            <Flame size={32} />
          </div>
          <div className="flex-1 text-left">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="text-xl font-black italic tracking-tighter uppercase">Truth or Dare</h4>
              <span className="bg-pink-500 text-white text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter">New</span>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">The ultimate party game for friends.</p>
          </div>
          <div className="w-10 h-10 rounded-full border border-black/5 dark:border-white/10 flex items-center justify-center">
            <ArrowRight size={18} className="text-cyan-500" />
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/never-have-i-ever')}
          className="w-full relative overflow-hidden rounded-[32px] p-6 sleek-card group flex items-center gap-6"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Hand size={48} className="text-cyan-500" />
          </div>
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-fuchsia-600 to-purple-700 flex items-center justify-center text-white shadow-lg shadow-fuchsia-500/20 group-hover:-rotate-6 transition-transform">
            <Hand size={32} />
          </div>
          <div className="flex-1 text-left">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="text-xl font-black italic tracking-tighter uppercase">Never Have I</h4>
              <span className="bg-cyan-500 text-white text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter">Wild</span>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">Reveal who has done the craziest things.</p>
          </div>
          <div className="w-10 h-10 rounded-full border border-black/5 dark:border-white/10 flex items-center justify-center">
            <ArrowRight size={18} className="text-fuchsia-500" />
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/couples')}
          className="w-full relative overflow-hidden rounded-[32px] p-6 sleek-card group flex items-center gap-6"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Heart size={48} className="text-rose-500" />
          </div>
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center text-white shadow-lg shadow-rose-500/20 group-hover:scale-110 transition-transform">
            <Heart size={32} />
          </div>
          <div className="flex-1 text-left">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="text-xl font-black italic tracking-tighter uppercase">Couples Only</h4>
              <span className="bg-rose-500 text-white text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter">Romantic</span>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">Deepen your connection or spark passion.</p>
          </div>
          <div className="w-10 h-10 rounded-full border border-black/5 dark:border-white/10 flex items-center justify-center">
            <ArrowRight size={18} className="text-rose-500" />
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/most-likely-to')}
          className="w-full relative overflow-hidden rounded-[32px] p-6 sleek-card group flex items-center gap-6"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Users size={48} className="text-orange-500" />
          </div>
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white shadow-lg shadow-orange-500/20 group-hover:rotate-12 transition-transform">
            <Users size={32} />
          </div>
          <div className="flex-1 text-left">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="text-xl font-black italic tracking-tighter uppercase">Most Likely To</h4>
              <span className="bg-orange-500 text-white text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter">Vote</span>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">Point at the person who fits best.</p>
          </div>
          <div className="w-10 h-10 rounded-full border border-black/5 dark:border-white/10 flex items-center justify-center">
            <ArrowRight size={18} className="text-orange-500" />
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/drink-roulette')}
          className="w-full relative overflow-hidden rounded-[32px] p-6 sleek-card group flex items-center gap-6"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Beer size={48} className="text-amber-500" />
          </div>
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white shadow-lg shadow-amber-500/20 group-hover:rotate-12 transition-transform">
            <Beer size={32} />
          </div>
          <div className="flex-1 text-left">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="text-xl font-black italic tracking-tighter uppercase">Drink Roulette</h4>
              <span className="bg-amber-500 text-white text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter">Party</span>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">Fun drinking rules & mini-challenges.</p>
          </div>
          <div className="w-10 h-10 rounded-full border border-black/5 dark:border-white/10 flex items-center justify-center">
            <ArrowRight size={18} className="text-amber-500" />
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/hot-seat')}
          className="w-full relative overflow-hidden rounded-[32px] p-6 sleek-card group flex items-center gap-6 border-2 border-red-500/10"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Timer size={48} className="text-red-500" />
          </div>
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center text-white shadow-lg shadow-red-500/20 group-hover:scale-110 transition-transform">
            <Timer size={32} />
          </div>
          <div className="flex-1 text-left">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="text-xl font-black italic tracking-tighter uppercase">Hot Seat</h4>
              <span className="bg-red-500 text-white text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter">Timed</span>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">Rapid-fire interrogation against the clock.</p>
          </div>
          <div className="w-10 h-10 rounded-full border border-black/5 dark:border-white/10 flex items-center justify-center">
            <ArrowRight size={18} className="text-red-500" />
          </div>
        </motion.button>
      </div>

      <div className="space-y-4">
        <h3 className="text-[10px] font-black tracking-[0.3em] uppercase text-zinc-500 dark:text-zinc-400 ml-2">Game Modes</h3>
        <div className="grid grid-cols-1 gap-3">
          {MODES.map((mode, index) => (
            <motion.button
              key={mode.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/game/${mode.id}`)}
              className="group sleek-card p-5 rounded-[24px] flex items-center gap-4 transition-all hover:bg-black/5 dark:hover:bg-white/10 text-left"
            >
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-transform group-hover:scale-110",
                mode.id === 'daily' ? 'bg-cyan-500/10 dark:bg-cyan-500/20' :
                mode.id === 'classic' ? 'bg-blue-500/10 dark:bg-blue-500/20' :
                mode.id === 'party' ? 'bg-orange-500/10 dark:bg-orange-500/20' :
                mode.id === 'funny' ? 'bg-yellow-500/10 dark:bg-yellow-500/20' :
                mode.id === 'deep' ? 'bg-purple-500/10 dark:bg-purple-500/20' :
                mode.id === 'extreme' ? 'bg-red-500/10 dark:bg-red-500/20' : 'bg-pink-600/10 dark:bg-pink-600/20'
              )}>
                {mode.icon}
              </div>
              <div className="flex-1">
                <div className="font-bold text-lg leading-none mb-1 text-zinc-900 dark:text-zinc-100">{mode.label} Mode</div>
                <div className="text-[10px] opacity-40 uppercase font-black tracking-widest leading-none text-zinc-500 dark:text-zinc-100">
                  {mode.id === 'daily' ? '15 Random questions mix' :
                   mode.id === 'classic' ? 'Balanced questions' : 
                   mode.id === 'party' ? 'Group dynamics' :
                   mode.id === 'funny' ? 'Comedy & chaos' :
                   mode.id === 'deep' ? 'Soul searching' :
                   mode.id === 'extreme' ? 'Extreme risk' : '18+ Adult content'}
                </div>
              </div>
              <div className="w-8 h-8 rounded-full border border-black/5 dark:border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight size={14} className="text-zinc-400 dark:text-white/40" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="pt-8 border-t border-black/5 dark:border-white/5">
        <p className="text-[8px] text-center text-zinc-400 mt-4 uppercase tracking-[0.3em] font-black italic">
          Party Roulette v1.2.0 • Pro Version Available
        </p>
      </div>
    </div>
  );
}
