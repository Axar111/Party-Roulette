import { motion } from 'motion/react';
import { Heart, Trash2, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export function Favorites() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState<{id: string, text: string}[]>([
    { id: 'c1', text: "Would you rather see 10 minutes into your own future OR 10 minutes into the future of anyone else?" },
    { id: 'd2', text: "Would you rather be rich but lonely OR poor but loved?" }
  ]);

  return (
    <div className="space-y-8 pb-10">
      <div className="pt-4">
        <h1 className="text-3xl font-black italic tracking-tighter uppercase leading-none text-zinc-900 dark:text-zinc-100">
          <span className="text-gradient-cyan">Your</span><br/>Favorites
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-[10px] font-black tracking-[0.3em] uppercase mt-2">The best dilemmas</p>
      </div>

      {favorites.length > 0 ? (
        <div className="space-y-4">
          {favorites.map((fav, index) => (
            <motion.div
              key={fav.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-white/5 p-6 rounded-[2rem] border border-black/5 dark:border-white/10 shadow-sm dark:shadow-lg relative group"
            >
              <p className="font-bold text-lg leading-snug mb-4 pr-10 text-zinc-900 dark:text-zinc-100">
                {fav.text}
              </p>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => navigate('/game/classic')}
                  className="px-4 py-2 bg-purple-600 text-white text-xs font-black rounded-full flex items-center gap-2 active:scale-95 transition-transform"
                >
                  PLAY AGAIN <Play size={12} fill="currentColor" />
                </button>
                <button 
                  onClick={() => setFavorites(prev => prev.filter(f => f.id !== fav.id))}
                  className="p-2 text-zinc-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
              <div className="absolute top-6 right-6 text-red-500">
                <Heart size={20} fill="currentColor" />
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center p-12 text-center space-y-4 bg-black/5 dark:bg-white/5 rounded-[3rem] border-2 border-dashed border-black/5 dark:border-white/10 mt-10">
          <Heart size={48} className="text-zinc-300 dark:text-zinc-700" />
          <p className="font-bold text-zinc-400 dark:text-zinc-500">No favorites yet. Double tap a question to save it!</p>
          <button 
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-zinc-900 dark:bg-zinc-100 text-zinc-100 dark:text-zinc-900 font-black rounded-full shadow-lg"
          >
            DISCOVER QUESTIONS
          </button>
        </div>
      )}
    </div>
  );
}
