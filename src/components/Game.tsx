import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Share2, ArrowRight, RefreshCw, CheckCircle2, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Category, Question } from '../types/game';
import { cn, vibrate } from '../lib/utils';
import { useTheme } from '../components/ThemeContext';

export function Game() {
  const { category = 'classic' } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const { settings } = useTheme();
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdultWarning, setShowAdultWarning] = useState(category === 'adult');
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    setShowAdultWarning(category === 'adult');
    setIsFinished(false);
    setCurrentIndex(0);
    setSelectedOption(null);
  }, [category]);

  useEffect(() => {
    const loadQuestions = async () => {
      setLoading(true);
      try {
        let data: Question[] = [];
        if (category === 'daily') {
          const files = ['classic', 'party', 'funny', 'deep', 'extreme', 'adult'];
          const allQuestions = await Promise.all(
            files.map(async (f) => {
              try {
                const res = await import(`../../public/data/questions/${f}.json`);
                return res.default as Question[];
              } catch (err) {
                console.error(`Error loading ${f}.json`, err);
                return [];
              }
            })
          );
          data = allQuestions.flat();
        } else {
          switch(category) {
            case 'classic':
              data = (await import('../../public/data/questions/classic.json')).default as Question[];
              break;
            case 'party':
              data = (await import('../../public/data/questions/party.json')).default as Question[];
              break;
            case 'funny':
              data = (await import('../../public/data/questions/funny.json')).default as Question[];
              break;
            case 'deep':
              data = (await import('../../public/data/questions/deep.json')).default as Question[];
              break;
            case 'extreme':
              data = (await import('../../public/data/questions/extreme.json')).default as Question[];
              break;
            case 'adult':
              data = (await import('../../public/data/questions/adult.json')).default as Question[];
              break;
            default:
              data = (await import('../../public/data/questions/classic.json')).default as Question[];
          }
        }
        
        // Shuffle questions
        const shuffled = [...data].sort(() => Math.random() - 0.5);
        // Limit to 10 per session, or 15 for daily mode
        const limit = category === 'daily' ? 15 : 10;
        setQuestions(shuffled.slice(0, limit));
      } catch (e) {
        console.error("Failed to load questions", e);
        navigate('/game/classic');
      } finally {
        setLoading(false);
      }
    };
    loadQuestions();
  }, [category, navigate]);

  const currentQuestion = questions[currentIndex];

  const handleSelect = (option: 'A' | 'B') => {
    if (selectedOption) return;
    
    setSelectedOption(option);
    if (settings.hapticEnabled) vibrate();
    
    if (category === 'party' || currentIndex === questions.length - 1) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#8B5CF6', '#3B82F6', '#F59E0B', '#22d3ee']
      });
    }
  };

  const nextQuestion = () => {
    setSelectedOption(null);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setIsFinished(true);
    }
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const handleShare = async () => {
    if (!currentQuestion) return;
    const text = `Would you rather...\n\nA: ${currentQuestion.optionA.text}\nB: ${currentQuestion.optionB.text}\n\nPlay here: ${window.location.origin}`;
    
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Would You Rather?', text });
      } catch (e) {}
    } else {
      navigator.clipboard.writeText(text);
      alert('Link copied to clipboard!');
    }
  };

  if (showAdultWarning) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-8 p-10 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 rounded-full bg-pink-500/10 border border-pink-500/20 flex items-center justify-center mb-4">
          <Zap size={48} className="text-pink-500" />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-black italic tracking-tighter text-zinc-900 dark:text-zinc-100">18+ CONTENT</h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium leading-relaxed">
            This mode contains mature themes and explicit situations intended for adults. By proceeding, you confirm you are at least 18 years old.
          </p>
        </div>
        <div className="w-full space-y-3 pt-4">
          <button 
            onClick={() => setShowAdultWarning(false)}
            className="w-full py-5 rounded-[24px] bg-pink-600 text-white font-black uppercase tracking-widest shadow-[0_10px_30px_rgba(219,39,119,0.3)] hover:scale-105 active:scale-95 transition-all"
          >
            I AM 18+ ENTER NOW
          </button>
          <button 
            onClick={() => navigate('/')}
            className="w-full py-5 rounded-[24px] bg-black/5 dark:bg-white/5 text-zinc-500 dark:text-zinc-400 font-black uppercase tracking-widest hover:bg-black/10 dark:hover:bg-white/10 transition-all font-sans"
          >
            NOT NOW
          </button>
        </div>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-8 p-6 text-center animate-in fade-in zoom-in duration-700">
        <div className="relative">
          <div className="w-32 h-32 rounded-[40px] bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center mb-4">
            <CheckCircle2 size={64} className="text-cyan-400" />
          </div>
          <motion.div 
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -top-2 -right-2 bg-fuchsia-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter"
          >
            Session Done
          </motion.div>
        </div>
        
        <div className="space-y-4">
          <h2 className="text-4xl font-black italic tracking-tighter leading-none text-zinc-900 dark:text-zinc-100">
            YOU'RE ON A <br/>
            <span className="text-gradient-cyan">WINNING STREAK!</span>
          </h2>
          <p className="text-zinc-400 dark:text-zinc-500 text-sm font-medium px-10">
            You just completed {questions.length} questions in {category} mode. Your insights are legendary!
          </p>
        </div>

        <div className="w-full space-y-4 pt-6">
          <button 
            onClick={() => window.location.reload()}
            className="w-full py-5 rounded-[32px] bg-zinc-900 dark:bg-white text-white dark:text-black font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-[0_15px_40px_rgba(0,0,0,0.1)] dark:shadow-[0_15px_40px_rgba(255,255,255,0.1)]"
          >
            PLAY AGAIN <RefreshCw size={20} />
          </button>
          
          <button 
            onClick={() => navigate('/')}
            className="w-full py-5 rounded-[32px] bg-black/5 dark:bg-white/5 text-zinc-400 dark:text-zinc-500 border border-black/10 dark:border-white/10 font-black uppercase tracking-widest hover:bg-black/10 dark:hover:bg-white/10 transition-all"
          >
            BACK TO MODES
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
        <RefreshCw className="animate-spin text-purple-500" size={48} />
        <p className="font-bold text-zinc-500 dark:text-zinc-400">Loading questions...</p>
      </div>
    );
  }

  if (!currentQuestion) return null;

  return (
    <div className="h-full flex flex-col space-y-6 pt-4">
      <div className="flex items-center justify-between">
        <div className={cn(
          "px-4 py-1 rounded-full border transition-all duration-500",
          category === 'daily' 
            ? "bg-gradient-to-r from-cyan-500/10 via-fuchsia-500/10 to-cyan-500/10 border-cyan-500/20 shadow-[0_0_15px_rgba(34,211,238,0.2)] animate-pulse" 
            : "bg-purple-500/10 border-purple-500/20"
        )}>
          <span className={cn(
            "text-xs font-black uppercase tracking-widest transition-colors",
            category === 'daily' ? "text-cyan-600 dark:text-cyan-400" : "text-purple-600 dark:text-purple-400"
          )}>
            {category === 'daily' ? '✨ Daily Mix' : `${category} mode`}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => toggleFavorite(currentQuestion.id)}
            className={cn(
              "p-2 rounded-full transition-colors",
              favorites.includes(currentQuestion.id) ? "text-red-500 bg-red-500/10" : "text-zinc-400 bg-black/5 dark:bg-zinc-800 dark:text-zinc-300 dark:bg-white/5"
            )}
          >
            <Heart size={20} fill={favorites.includes(currentQuestion.id) ? "currentColor" : "none"} />
          </button>
          <button onClick={handleShare} className="p-2 rounded-full text-zinc-400 bg-black/5 dark:bg-zinc-800 dark:text-zinc-300 dark:bg-white/5">
            <Share2 size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-6">
        {/* Question Text */}
        <div className="text-center px-6 py-10 sleek-card relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-500/50 via-fuchsia-500/50 to-cyan-500/50 opacity-30" />
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 dark:text-white/20">Question {currentIndex + 1} of {questions.length}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black italic tracking-tighter leading-tight font-sans text-zinc-900 dark:text-zinc-100 text-balance">
              {currentQuestion.question}
            </h2>
          </div>
        </div>

        {/* Choice A */}
        <motion.button
          disabled={!!selectedOption}
          onClick={() => handleSelect('A')}
          className={cn(
            "relative flex-1 rounded-[40px] p-8 flex flex-col items-center justify-center text-center overflow-hidden transition-all duration-500 group border-2",
            selectedOption === 'A' ? "bg-cyan-500/20 border-cyan-500 text-cyan-700 dark:text-cyan-50 shadow-[0_0_30px_rgba(34,211,238,0.2)]" : 
            selectedOption === 'B' ? "bg-black/5 dark:bg-white/5 border-transparent opacity-30 scale-95" :
            "bg-black/[0.03] dark:bg-white/5 border-black/5 dark:border-white/10 hover:border-cyan-500/50 hover:bg-black/[0.05] dark:hover:bg-white/10 active:scale-95 text-zinc-800 dark:text-zinc-200"
          )}
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-cyan-400/30 opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className={cn("text-2xl font-black leading-tight z-10 font-sans italic tracking-tight uppercase", selectedOption === 'A' ? "scale-105" : "")}>
            {currentQuestion.optionA.text}
          </span>
          
          <AnimatePresence>
            {selectedOption && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 flex flex-col items-center z-10 w-full px-10"
              >
                <div className="text-5xl font-black mb-3 text-cyan-600 dark:text-cyan-400 tracking-tighter italic">{currentQuestion.optionA.percentage}%</div>
                <div className="w-full bg-black/10 dark:bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${currentQuestion.optionA.percentage}%` }}
                    className="bg-cyan-500 dark:bg-cyan-400 h-full shadow-[0_0_10px_rgba(34,211,238,0.5)] dark:shadow-[0_0_10px_#22d3ee]"
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        <div className="flex items-center justify-center py-2 relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-zinc-50 dark:bg-[#050505] border border-black/10 dark:border-white/10 flex items-center justify-center z-20 shadow-xl">
              <span className="font-black italic text-zinc-300 dark:text-white/20 text-xs tracking-tighter">VS</span>
            </div>
          </div>
          <div className="h-[1px] w-full bg-black/5 dark:bg-white/10" />
        </div>

        {/* Choice B */}
        <motion.button
          disabled={!!selectedOption}
          onClick={() => handleSelect('B')}
          className={cn(
            "relative flex-1 rounded-[40px] p-8 flex flex-col items-center justify-center text-center overflow-hidden transition-all duration-500 group border-2",
            selectedOption === 'B' ? "bg-fuchsia-500/20 border-fuchsia-500 text-fuchsia-700 dark:text-fuchsia-50 shadow-[0_0_30px_rgba(192,38,211,0.2)]" : 
            selectedOption === 'A' ? "bg-black/5 dark:bg-white/5 border-transparent opacity-30 scale-95" :
            "bg-black/[0.03] dark:bg-white/5 border-black/5 dark:border-white/10 hover:border-fuchsia-500/50 hover:bg-black/[0.05] dark:hover:bg-white/10 active:scale-95 text-zinc-800 dark:text-zinc-200"
          )}
        >
          <div className="absolute bottom-0 left-0 w-full h-1 bg-fuchsia-400/30 opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className={cn("text-2xl font-black leading-tight z-10 font-sans italic tracking-tight uppercase", selectedOption === 'B' ? "scale-105" : "")}>
            {currentQuestion.optionB.text}
          </span>
          
          <AnimatePresence>
            {selectedOption && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 flex flex-col items-center z-10 w-full px-10"
              >
                <div className="text-5xl font-black mb-3 text-fuchsia-600 dark:text-fuchsia-400 tracking-tighter italic">{currentQuestion.optionB.percentage}%</div>
                <div className="w-full bg-black/10 dark:bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${currentQuestion.optionB.percentage}%` }}
                    className="bg-fuchsia-500 h-full shadow-[0_0_10px_rgba(192,38,211,0.5)] dark:shadow-[0_0_10px_#c026d3]"
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      <AnimatePresence>
        {selectedOption && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center gap-4"
          >
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 italic">
              {selectedOption === 'A' ? "Most people agree with you!" : "You're in the minority!"}
            </p>
            <button
              onClick={nextQuestion}
              className="w-full py-5 rounded-3xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-black flex items-center justify-center gap-3 group transition-transform active:scale-95"
            >
              NEXT QUESTION
              <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
