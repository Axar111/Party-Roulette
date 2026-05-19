import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  UserPlus, 
  UserMinus, 
  Trash2, 
  ArrowLeft, 
  RotateCcw, 
  MessageSquare, 
  Zap, 
  Flame, 
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Trophy,
  Crown,
  Type,
  Send,
  Flag
} from 'lucide-react';
import { TRUTH_OR_DARE_DATA, TruthOrDareItem } from '../data/truthOrDare';
import { cn } from '../lib/utils';
import { BottleSpinner } from './BottleSpinner';

type GameState = 'setup' | 'wildcards' | 'mode-select' | 'playing' | 'revealed' | 'leaderboard';

export function TruthOrDare() {
  const navigate = useNavigate();
  const [gameState, setGameState] = useState<GameState>('setup');
  const [players, setPlayers] = useState<string[]>([]);
  const [newPlayerName, setNewPlayerName] = useState('');
  const [currentLevel, setCurrentLevel] = useState<'casual' | 'adult'>('casual');
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [currentOption, setCurrentOption] = useState<'truth' | 'dare' | null>(null);
  const [currentItem, setCurrentItem] = useState<TruthOrDareItem | null>(null);
  const [history, setHistory] = useState<{player: string, type: 'truth' | 'dare', text: string}[]>([]);
  const [useBottle, setUseBottle] = useState(true);
  const [pickingPlayer, setPickingPlayer] = useState(false);
  
  // Leaderboard & Points State
  const [playerStats, setPlayerStats] = useState<Record<string, { 
    points: number, 
    truths: number, 
    dares: number 
  }>>({});
  
  // Wildcards State
  const [customPrompts, setCustomPrompts] = useState<TruthOrDareItem[]>([]);
  const [wildcardText, setWildcardText] = useState('');
  const [wildcardType, setWildcardType] = useState<'truth' | 'dare'>('truth');
  const [wildcardCount, setWildcardCount] = useState(0);

  const addPlayer = () => {
    if (newPlayerName.trim() && !players.includes(newPlayerName.trim())) {
      const name = newPlayerName.trim();
      setPlayers([...players, name]);
      setPlayerStats(prev => ({
        ...prev,
        [name]: { points: 0, truths: 0, dares: 0 }
      }));
      setNewPlayerName('');
    }
  };

  const removePlayer = (index: number) => {
    const playerToRemove = players[index];
    setPlayers(players.filter((_, i) => i !== index));
    const newStats = { ...playerStats };
    delete newStats[playerToRemove];
    setPlayerStats(newStats);
  };

  const startWildcards = () => {
    if (players.length >= 2) {
      setGameState('wildcards');
    }
  };

  const addWildcard = () => {
    if (wildcardText.trim()) {
      const newItem: TruthOrDareItem = {
        id: `custom-${Date.now()}`,
        type: wildcardType,
        text: wildcardText.trim(),
        level: 'casual' // Custom ones show in both levels for simplicity or as "special"
      };
      setCustomPrompts([...customPrompts, newItem]);
      setWildcardText('');
      setWildcardCount(prev => prev + 1);
    }
  };

  const startGame = () => {
    setGameState('mode-select');
  };

  const selectMode = (level: 'casual' | 'adult') => {
    setCurrentLevel(level);
    setGameState('playing');
    setCurrentPlayerIndex(0);
    if (useBottle) {
      setPickingPlayer(true);
    }
  };

  const pickOption = (type: 'truth' | 'dare') => {
    const pool = [...TRUTH_OR_DARE_DATA.filter(item => item.type === type && item.level === currentLevel), 
                  ...customPrompts.filter(item => item.type === type)];
    const randomItem = pool[Math.floor(Math.random() * pool.length)];
    setCurrentOption(type);
    setCurrentItem(randomItem);
    setGameState('revealed');
  };

  const nextTurn = (completed: boolean) => {
    const currentPlayer = players[currentPlayerIndex];

    if (completed && currentItem && currentOption) {
      const points = currentOption === 'dare' ? 10 : 5;
      setPlayerStats(prev => ({
        ...prev,
        [currentPlayer]: {
          points: prev[currentPlayer].points + points,
          truths: prev[currentPlayer].truths + (currentOption === 'truth' ? 1 : 0),
          dares: prev[currentPlayer].dares + (currentOption === 'dare' ? 1 : 0),
        }
      }));
      
      setHistory([{
        player: currentPlayer,
        type: currentOption,
        text: currentItem.text
      }, ...history].slice(0, 5));
    }
    
    if (useBottle) {
      setPickingPlayer(true);
    } else {
      setCurrentPlayerIndex((currentPlayerIndex + 1) % players.length);
    }
    
    setCurrentOption(null);
    setCurrentItem(null);
    setGameState('playing');
  };

  const finishGame = () => {
    setGameState('leaderboard');
  };

  const resetGame = () => {
    setGameState('setup');
    setCurrentPlayerIndex(0);
    setCurrentOption(null);
    setCurrentItem(null);
    setHistory([]);
    setCustomPrompts([]);
    setWildcardCount(0);
    const newStats: Record<string, any> = {};
    players.forEach(p => newStats[p] = { points: 0, truths: 0, dares: 0 });
    setPlayerStats(newStats);
  };

  const getWinners = () => {
    const statsArray = Object.keys(playerStats).map(name => ({
      name,
      points: playerStats[name].points,
      truths: playerStats[name].truths,
      dares: playerStats[name].dares
    }));
    const daredevil = [...statsArray].sort((a, b) => b.dares - a.dares)[0] || { name: 'N/A', dares: 0 };
    const shyPlayer = [...statsArray].sort((a, b) => b.truths - a.truths)[0] || { name: 'N/A', truths: 0 };
    const leader = [...statsArray].sort((a, b) => b.points - a.points)[0] || { name: 'N/A', points: 0 };
    return { daredevil, shyPlayer, leader };
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between pt-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={gameState === 'setup' ? () => navigate('/') : resetGame}
            className="p-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-zinc-600 dark:text-zinc-400"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-black italic tracking-tighter uppercase leading-none text-zinc-900 dark:text-zinc-100">
              <span className="text-gradient-cyan">Truth</span><br/>or Dare
            </h1>
          </div>
        </div>
        {(gameState === 'playing' || gameState === 'revealed') && (
           <button 
             onClick={finishGame}
             className="px-4 py-2 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[10px] font-black uppercase tracking-widest flex items-center gap-2"
           >
             <Flag size={14} />
             Finish
           </button>
        )}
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
            <div className="sleek-card p-6 space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <Users className="text-cyan-500" size={24} />
                <h2 className="text-lg font-bold">Add Players</h2>
              </div>
              
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={newPlayerName}
                  onChange={(e) => setNewPlayerName(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addPlayer()}
                  placeholder="Player Name..."
                  className="flex-1 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl px-4 py-3 focus:border-cyan-500 transition-colors dark:text-white"
                />
                <button 
                  onClick={addPlayer}
                  className="bg-cyan-500 text-white p-3 rounded-2xl shadow-lg shadow-cyan-500/20 active:scale-95 transition-transform"
                >
                  <UserPlus size={24} />
                </button>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {players.map((player, index) => (
                  <motion.div 
                    layout
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    key={index} 
                    className="flex items-center gap-2 bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 px-4 py-2 rounded-full"
                  >
                    <span className="text-sm font-bold">{player}</span>
                    <button onClick={() => removePlayer(index)} className="text-zinc-400 hover:text-red-500 transition-colors">
                      <UserMinus size={14} />
                    </button>
                  </motion.div>
                ))}
              </div>

              {players.length < 2 && (
                <p className="text-xs text-zinc-500 dark:text-zinc-400 italic">Add at least 2 players to start</p>
              )}
            </div>

            <div className="flex items-center justify-between px-6 py-4 bg-black/5 dark:bg-white/5 rounded-3xl border border-black/5">
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase text-zinc-400">Pick Mode</span>
                <span className="font-bold text-sm">{useBottle ? 'Spin the Bottle' : 'Sequential Turns'}</span>
              </div>
              <button 
                onClick={() => setUseBottle(!useBottle)}
                className={cn(
                  "w-12 h-6 rounded-full relative transition-colors",
                  useBottle ? "bg-cyan-500" : "bg-zinc-300 dark:bg-zinc-700"
                )}
              >
                <div className={cn(
                  "absolute top-1 w-4 h-4 rounded-full bg-white transition-all",
                  useBottle ? "left-7" : "left-1"
                )} />
              </button>
            </div>

            <button 
              disabled={players.length < 2}
              onClick={startWildcards}
              className={cn(
                "w-full py-5 rounded-[32px] font-black uppercase tracking-widest transition-all shadow-xl",
                players.length >= 2 
                  ? "bg-zinc-900 dark:bg-white text-white dark:text-black shadow-zinc-900/20 dark:shadow-white/10 scale-100" 
                  : "bg-zinc-200 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-600 cursor-not-allowed scale-95"
              )}
            >
              ADD WILDCARDS
            </button>
          </motion.div>
        )}

        {gameState === 'wildcards' && (
          <motion.div 
            key="wildcards"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="sleek-card p-8 space-y-6 text-center">
              <div className="w-16 h-16 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-500 mx-auto">
                <Type size={32} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black italic uppercase tracking-tighter">Wildcard Secret Prompts</h3>
                <p className="text-xs text-zinc-500">Each player, type something secret! It stays anonymous.</p>
              </div>

              <div className="flex bg-black/5 dark:bg-white/5 p-1 rounded-2xl border border-black/5 dark:border-white/10">
                <button 
                  onClick={() => setWildcardType('truth')}
                  className={cn(
                    "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                    wildcardType === 'truth' ? "bg-cyan-500 text-white shadow-lg" : "text-zinc-500"
                  )}
                >
                  Truth
                </button>
                <button 
                  onClick={() => setWildcardType('dare')}
                  className={cn(
                    "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                    wildcardType === 'dare' ? "bg-pink-500 text-white shadow-lg" : "text-zinc-500"
                  )}
                >
                  Dare
                </button>
              </div>

              <div className="space-y-4">
                <textarea 
                  value={wildcardText}
                  onChange={(e) => setWildcardText(e.target.value)}
                  placeholder="Write your secret prompt here..."
                  className="w-full h-32 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-3xl p-6 text-sm dark:text-white focus:border-purple-500 transition-colors"
                />
                <button 
                  onClick={addWildcard}
                  disabled={!wildcardText.trim()}
                  className="w-full py-4 bg-purple-500 text-white rounded-3xl font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 disabled:opacity-50"
                >
                  <Send size={18} />
                  ADD ANONYMOUSLY
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 py-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Added:</span>
                <span className="w-8 h-8 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-black flex items-center justify-center text-xs font-bold">
                  {wildcardCount}
                </span>
              </div>
            </div>

            <button 
              onClick={startGame}
              className="w-full py-5 rounded-[32px] bg-zinc-900 dark:bg-white text-white dark:text-black font-black uppercase tracking-widest shadow-xl"
            >
              START GAME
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
                <ShieldCheck size={80} />
              </div>
              <ShieldCheck className="text-cyan-500 mb-4" size={32} />
              <h3 className="text-2xl font-black italic tracking-tighter uppercase mb-2">Casual</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Funny, lighthearted truths and dares for everyone.</p>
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
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Wild, spicy, and mature prompts for the adventurous.</p>
            </button>
          </motion.div>
        )}

        {gameState === 'playing' && (
          <motion.div 
            key="playing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center space-y-4 py-6">
              <span className="text-[10px] font-black tracking-[0.4em] uppercase text-zinc-400">Current Turn</span>
              <h2 className={cn(
                "text-5xl font-black italic tracking-tighter transition-all duration-500",
                pickingPlayer ? "opacity-30 blur-sm scale-90" : "text-gradient-cyan opacity-100 scale-100"
              )}>
                {players[currentPlayerIndex]}
              </h2>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20">
                <Trophy size={14} />
                <span className="text-[10px] font-black uppercase text-amber-600 dark:text-amber-400">{playerStats[players[currentPlayerIndex]]?.points || 0} Points</span>
              </div>
            </div>

            {useBottle && !currentOption && (
              <div className="relative pb-10">
                <div className={cn(
                  "absolute inset-0 bg-cyan-500/5 rounded-full blur-[100px] transition-opacity duration-1000",
                  pickingPlayer ? "opacity-100" : "opacity-0"
                )} />
                <BottleSpinner 
                  playerCount={players.length}
                  onSpinEnd={(index) => {
                    setCurrentPlayerIndex(index);
                    setPickingPlayer(false);
                  }}
                />
              </div>
            )}

            <div className={cn(
              "grid grid-cols-2 gap-4 transition-all duration-500",
              (useBottle && pickingPlayer) ? "opacity-30 pointer-events-none grayscale scale-95" : "opacity-100 scale-100"
            )}>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => pickOption('truth')}
                className="aspect-square rounded-[40px] sleek-card flex flex-col items-center justify-center gap-4 group border-2 border-transparent hover:border-cyan-500/50"
              >
                <div className="w-16 h-16 rounded-3xl bg-cyan-500/10 flex items-center justify-center text-cyan-500 group-hover:rotate-12 transition-transform">
                  <MessageSquare size={32} />
                </div>
                <div className="text-center">
                  <span className="font-black italic uppercase tracking-widest text-lg block">Truth</span>
                  <span className="text-[8px] font-black text-cyan-500/50 uppercase">+5 PTS</span>
                </div>
              </motion.button>

              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => pickOption('dare')}
                className="aspect-square rounded-[40px] sleek-card flex flex-col items-center justify-center gap-4 group border-2 border-transparent hover:border-pink-500/50"
              >
                <div className="w-16 h-16 rounded-3xl bg-pink-500/10 flex items-center justify-center text-pink-500 group-hover:-rotate-12 transition-transform">
                  <Zap size={32} />
                </div>
                <div className="text-center">
                  <span className="font-black italic uppercase tracking-widest text-lg block">Dare</span>
                  <span className="text-[8px] font-black text-pink-500/50 uppercase">+10 PTS</span>
                </div>
              </motion.button>
            </div>

            {history.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-[10px] font-black tracking-[0.2em] uppercase text-zinc-500 dark:text-zinc-400 ml-2">Recent Plays</h4>
                {history.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-black/5 dark:bg-white/5 rounded-2xl border border-black/5 dark:border-white/10 text-xs">
                    <span className="font-bold text-cyan-600 dark:text-cyan-400">{item.player}</span>
                    <span className="opacity-50 text-[10px] uppercase font-black">{item.type}</span>
                    <span className="flex-1 opacity-70 truncate italic">{item.text}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {gameState === 'revealed' && currentItem && (
          <motion.div 
            key="revealed"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div className="sleek-card p-10 min-h-[400px] flex flex-col items-center justify-center text-center space-y-8 border-2 border-cyan-500/20 relative overflow-hidden">
               {/* Background Decorative Element */}
               <div className={cn(
                 "absolute -top-10 -right-10 w-40 h-40 rounded-full blur-[80px]",
                 currentOption === 'truth' ? "bg-cyan-500/20" : "bg-pink-500/20"
               )} />

               <div className={cn(
                 "w-20 h-20 rounded-full flex items-center justify-center mb-4",
                 currentOption === 'truth' ? "bg-cyan-500/10 text-cyan-500" : "bg-pink-500/10 text-pink-500"
               )}>
                 {currentOption === 'truth' ? <MessageSquare size={40} /> : <Zap size={40} />}
               </div>
               
               <div className="space-y-4 relative z-10">
                 <span className={cn(
                   "text-xs font-black uppercase tracking-[0.5em]",
                   currentOption === 'truth' ? "text-cyan-500" : "text-pink-500"
                 )}>
                   {currentOption} for {players[currentPlayerIndex]}
                 </span>
                 <h2 className="text-3xl md:text-4xl font-bold leading-tight text-balance">
                   "{currentItem.text}"
                 </h2>
               </div>

               <div className="flex flex-col w-full gap-3 pt-6 relative z-10">
                 <button 
                   onClick={() => nextTurn(true)}
                   className="w-full py-5 rounded-[32px] bg-zinc-900 dark:bg-white text-white dark:text-black font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl"
                 >
                   <CheckCircle2 size={20} />
                   COMPLETED (+{currentOption === 'dare' ? 10 : 5} PTS)
                 </button>
                 <button 
                  onClick={() => nextTurn(false)}
                  className="w-full py-5 rounded-[32px] bg-black/5 dark:bg-white/5 text-zinc-500 font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-red-500/10 hover:text-red-500 transition-all border border-black/10 dark:border-white/10"
                 >
                   <XCircle size={18} />
                   CHICKENED OUT
                 </button>
               </div>
            </div>
          </motion.div>
        )}

        {gameState === 'leaderboard' && (
          <motion.div 
            key="leaderboard"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2 py-4">
              <h2 className="text-4xl font-black italic tracking-tighter uppercase text-zinc-900 dark:text-zinc-100">
                Hall of <span className="text-cyan-500">Shame</span> & Fame
              </h2>
              <p className="text-xs text-zinc-500 uppercase tracking-widest font-black">Final Standings</p>
            </div>

            {/* Special Crowns */}
            <div className="grid grid-cols-2 gap-4">
               <div className="sleek-card p-6 text-center space-y-3 border-pink-500/20 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Crown size={48} className="text-pink-500" />
                  </div>
                  <Crown size={24} className="text-pink-500 mx-auto" />
                  <div className="space-y-1">
                    <span className="text-[8px] font-black uppercase tracking-widest text-zinc-500">Daredevil</span>
                    <h4 className="font-black italic uppercase text-lg truncate">{getWinners().daredevil.name}</h4>
                    <span className="text-[10px] font-bold text-pink-500 uppercase">{getWinners().daredevil.dares} Dares</span>
                  </div>
               </div>
               <div className="sleek-card p-6 text-center space-y-3 border-cyan-500/20 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2 opacity-10">
                    <MessageSquare size={48} className="text-cyan-500" />
                  </div>
                  <Crown size={24} className="text-cyan-500 mx-auto" />
                  <div className="space-y-1">
                    <span className="text-[8px] font-black uppercase tracking-widest text-zinc-500">Shyest Player</span>
                    <h4 className="font-black italic uppercase text-lg truncate">{getWinners().shyPlayer.name}</h4>
                    <span className="text-[10px] font-bold text-cyan-500 uppercase">{getWinners().shyPlayer.truths} Truths</span>
                  </div>
               </div>
            </div>

            {/* Full List */}
            <div className="sleek-card overflow-hidden">
               <div className="bg-black/5 dark:bg-white/5 py-4 px-6 border-b border-black/5 dark:border-white/10 flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Player</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Score</span>
               </div>
               <div className="divide-y divide-black/5 dark:divide-white/5">
                 {players
                   .map(name => ({ name, ...playerStats[name] }))
                   .sort((a, b) => b.points - a.points)
                   .map((player, i) => (
                   <div key={player.name} className="p-5 flex justify-between items-center group hover:bg-black/5 transition-colors">
                      <div className="flex items-center gap-4">
                        <span className={cn(
                          "w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold",
                          i === 0 ? "bg-amber-500 text-white" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-500"
                        )}>
                          {i + 1}
                        </span>
                        <span className="font-black italic uppercase tracking-tight">{player.name}</span>
                        {i === 0 && <Trophy size={14} className="text-amber-500" />}
                      </div>
                      <div className="text-right">
                        <span className="text-xl font-black text-gradient-cyan leading-none">{player.points}</span>
                        <div className="flex gap-2 text-[8px] font-black opacity-30 uppercase mt-0.5">
                          <span>{player.truths}T</span>
                          <span>{player.dares}D</span>
                        </div>
                      </div>
                   </div>
                 ))}
               </div>
            </div>

            <button 
              onClick={resetGame}
              className="w-full py-5 rounded-[32px] bg-zinc-900 dark:bg-white text-white dark:text-black font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl"
            >
              <RotateCcw size={20} />
              PLAY AGAIN
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

