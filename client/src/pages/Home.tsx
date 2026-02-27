import { useState } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Play, ChevronDown, ChevronUp, Beaker } from 'lucide-react';
import { useAppState } from '@/hooks/use-app-state';
import { phraseOfTheDay } from '@/lib/data';
import { BlobBackground } from '@/components/BlobBackground';

export function Home() {
  const [, setLocation] = useLocation();
  const { streak, currentDay } = useAppState();
  const [scienceOpen, setScienceOpen] = useState(false);

  // Pick a phrase based on the day index
  const phrase = phraseOfTheDay[currentDay % phraseOfTheDay.length];

  const scienceLabels = [
    { icon: '🧠', text: "Spaced repetition improves retention by 200% — Ebbinghaus, 1885" },
    { icon: '📖', text: "Designed using SLA Input Hypothesis — Krashen, 1982" },
    { icon: '⚡', text: "Chunking reduces cognitive load — Miller's Law, 1956" },
    { icon: '📅', text: "Daily micro-sessions outperform cramming — Distributed Practice Theory" }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="p-6 pt-12 relative min-h-full"
    >
      <BlobBackground />
      
      <div className="relative z-10 space-y-8">
        
        {/* Header / Streak */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-extrabold text-[#1E293B]">¡Hola! 👋</h1>
            <p className="text-[#64748B] font-semibold mt-1">Ready to learn?</p>
          </div>
          <div className="card-bubbly px-4 py-2 flex items-center gap-2 border-2 border-[#FBBF24]/20">
            <Flame className="w-6 h-6 text-[#FBBF24] fill-[#FBBF24]" />
            <span className="text-xl font-extrabold text-[#D97706]">{streak}</span>
          </div>
        </div>

        {/* Main Action */}
        <div className="mt-8">
          <button 
            onClick={() => setLocation('/lesson')}
            className="w-full btn-primary-bubbly py-6 text-xl"
          >
            Start Lesson {currentDay}
            <Play className="w-6 h-6 ml-2 fill-white" />
          </button>
        </div>

        {/* Phrase of the day */}
        <div className="card-bubbly p-6 relative overflow-hidden bg-gradient-to-br from-white to-[#F0FDF4]">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#60A5FA]/10 blob-shape-2 rounded-full -mr-8 -mt-8" />
          <h3 className="text-lg font-bold text-[#60A5FA] mb-3 flex items-center gap-2">
            💡 Phrase of the Day
          </h3>
          <p className="text-2xl font-extrabold text-[#1E293B] font-display leading-tight">
            "{phrase.es}"
          </p>
          <p className="text-[#64748B] font-semibold mt-2">
            {phrase.en}
          </p>
        </div>

        {/* Science Card */}
        <div className="card-bubbly overflow-hidden border-2 border-[#4ADE80]/20">
          <button 
            onClick={() => setScienceOpen(!scienceOpen)}
            className="w-full p-4 flex items-center justify-between bg-white min-h-[48px]"
          >
            <div className="flex items-center gap-2 text-[#22C55E] font-bold">
              <Beaker className="w-5 h-5" />
              <span>🔬 Science Behind This</span>
            </div>
            {scienceOpen ? <ChevronUp className="w-5 h-5 text-[#64748B]" /> : <ChevronDown className="w-5 h-5 text-[#64748B]" />}
          </button>
          
          <AnimatePresence>
            {scienceOpen && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="bg-[#F0FDF4]/50 border-t border-gray-100"
              >
                <div className="p-4 space-y-3">
                  {scienceLabels.map((lbl, i) => (
                    <div key={i} className="flex items-start gap-3 bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                      <span className="text-xl">{lbl.icon}</span>
                      <p className="text-sm text-[#1E293B] font-semibold leading-snug">{lbl.text}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </motion.div>
  );
}
