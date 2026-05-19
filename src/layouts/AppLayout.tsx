import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Heart, Settings, History } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  const navItems = [
    { icon: <Home size={24} />, path: '/', label: 'Home' },
    { icon: <Heart size={24} />, path: '/favorites', label: 'Favorites' },
    { icon: <History size={24} />, path: '/history', label: 'Recent' },
    { icon: <Settings size={24} />, path: '/settings', label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#050505] text-zinc-950 dark:text-zinc-100 flex flex-col font-sans transition-colors duration-300 overflow-hidden relative">
      {/* Background Orbs */}
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-cyan-500/5 dark:bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] bg-fuchsia-600/5 dark:bg-fuchsia-600/10 rounded-full blur-[120px] pointer-events-none" />

      <main className="flex-1 w-full max-w-lg mx-auto relative z-10 px-4 pt-4 pb-20 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.02, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="h-full"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation Bar */}
      <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-white/70 dark:bg-black/60 backdrop-blur-2xl border border-black/5 dark:border-white/10 rounded-[32px] p-2 flex items-center justify-around shadow-[0_10px_30px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-50 transition-all duration-300">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "relative p-3 rounded-2xl transition-all duration-300 flex flex-col items-center gap-1",
                isActive ? "text-cyan-500 dark:text-cyan-400" : "text-zinc-400 dark:text-zinc-600"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-active"
                  className="absolute inset-0 bg-cyan-400/10 rounded-2xl"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              {item.icon}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
