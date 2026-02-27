import { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, ArrowRight, ArrowLeft, BrainCircuit } from 'lucide-react';
import { useAppState } from '@/hooks/use-app-state';
import { useTTS } from '@/hooks/use-tts';
import { lessonBank } from '@/lib/data';

export function Lesson() {
  const [, setLocation] = useLocation();
  const { currentDay } = useAppState();
  const { speakSpanish } = useTTS();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Generate 5-10 words for this specific day consistently
  const dailyWords = useMemo(() => {
    const seed = currentDay * 7; 
    // A simple deterministic way to pick 7 words based on day
    const selected = [];
    for(let i=0; i<7; i++) {
      selected.push(lessonBank[(seed + i) % lessonBank.length]);
    }
    return selected;
  }, [currentDay]);

  const currentWord = dailyWords[currentIndex];
  const progress = ((currentIndex) / dailyWords.length) * 100;

  const handleNext = () => {
    if (currentIndex < dailyWords.length - 1) {
      setCurrentIndex(c => c + 1);
    } else {
      setLocation('/quiz');
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(c => c - 1);
  };

  return (
    <div className="h-full flex flex-col pt-8 bg-[#F0FDF4]">
      {/* Top Bar & Progress */}
      <div className="px-6 space-y-4">
        <div className="flex justify-between items-center text-[#64748B] font-bold">
          <span>Day {currentDay}</span>
          <span>{currentIndex + 1} / {dailyWords.length}</span>
        </div>
        
        <div className="h-3 bg-[#E2E8F0] rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-[#4ADE80] to-[#FBBF24] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
        
        <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#64748B] opacity-80 pt-2">
          <BrainCircuit className="w-4 h-4" />
          Spaced repetition improves retention by 200%
        </div>
      </div>

      {/* Card Area */}
      <div className="flex-1 flex items-center justify-center px-6 mt-4 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, x: -50, rotate: -2 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="w-full aspect-[4/5] card-bubbly flex flex-col justify-center items-center relative group"
            onClick={() => speakSpanish(currentWord.es)}
          >
            <div className="absolute top-4 right-4 text-[#F472B6] font-bold text-sm uppercase bg-[#F472B6]/10 px-3 py-1 rounded-full">
              {currentWord.cat}
            </div>

            <button 
              className="absolute bottom-6 right-6 w-14 h-14 bg-[#60A5FA]/10 rounded-full flex items-center justify-center text-[#60A5FA] active:bg-[#60A5FA]/20 transition-colors"
              onClick={(e) => { e.stopPropagation(); speakSpanish(currentWord.es); }}
              aria-label="Listen"
            >
              <Volume2 className="w-8 h-8" />
            </button>

            <h2 className="text-5xl font-extrabold text-[#1E293B] mb-4 text-center px-4 leading-tight font-display">
              {currentWord.es}
            </h2>
            <div className="w-16 h-1 bg-[#E2E8F0] rounded-full mb-4" />
            <p className="text-2xl text-[#64748B] font-semibold text-center px-4">
              {currentWord.en}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="p-6 flex gap-4 mt-auto">
        <button 
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="btn-secondary-bubbly w-16 px-0 disabled:opacity-50 disabled:active:translate-y-0"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <button 
          onClick={handleNext}
          className="flex-1 btn-primary-bubbly"
        >
          {currentIndex === dailyWords.length - 1 ? 'Take Quiz 🎯' : 'Next Word'}
          {currentIndex !== dailyWords.length - 1 && <ArrowRight className="w-6 h-6" />}
        </button>
      </div>
    </div>
  );
}
