import { motion } from 'motion/react';
import { History as HistoryIcon, ArrowRight } from 'lucide-react';

export function History() {
  const history = [
    { id: 'h1', text: "Skip everywhere vs Run everywhere", date: "2 minutes ago", choice: "Skip" },
    { id: 'h2', text: "Rich but lonely vs Poor but loved", date: "1 hour ago", choice: "Loved" },
    { id: 'h3', text: "Speak all languages vs Speak to animals", date: "Yesterday", choice: "Languages" },
  ];

  return (
    <div className="space-y-8 pb-10">
      <div className="pt-4">
        <h1 className="text-3xl font-black italic tracking-tighter uppercase leading-none text-zinc-900 dark:text-zinc-100">
          <span className="text-gradient-cyan">Your</span><br/>History
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-[10px] font-black tracking-[0.3em] uppercase mt-2">Relive your choices</p>
      </div>

      <div className="space-y-3">
        {history.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between p-5 bg-black/5 dark:bg-white/5 rounded-[24px] border border-black/5 dark:border-white/10 transition-all hover:bg-black/10 dark:hover:bg-white/10"
          >
            <div className="space-y-2">
              <p className="font-bold text-sm leading-tight text-zinc-900 dark:text-zinc-100 line-clamp-1">{item.text}</p>
              <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.2em]">
                <span className="text-zinc-400 dark:text-zinc-500">{item.date}</span>
                <span className="w-1 h-1 bg-black/10 dark:bg-zinc-100/20 rounded-full" />
                <span className="text-cyan-600 dark:text-cyan-400">Choice: {item.choice}</span>
              </div>
            </div>
            <div className="p-2.5 bg-black/5 dark:bg-white/5 rounded-xl text-zinc-400 dark:text-zinc-500 border border-black/5 dark:border-white/5">
              <ArrowRight size={14} />
            </div>
          </motion.div>
        ))}
      </div>

      {history.length === 0 && (
        <div className="flex flex-col items-center justify-center p-12 text-center space-y-4">
          <HistoryIcon size={48} className="text-zinc-300 dark:text-zinc-700" />
          <p className="font-bold text-zinc-400 dark:text-zinc-500 italic">No history yet. Start playing!</p>
        </div>
      )}
    </div>
  );
}
