import { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppState } from '@/hooks/use-app-state';
import { lessonBank } from '@/lib/data';

interface Question {
  question: string;
  answer: string;
  options: string[];
}

export function Quiz() {
  const [, setLocation] = useLocation();
  const { currentDay, quizDirection } = useAppState();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  // Generate quiz questions
  const questions = useMemo(() => {
    // Re-generate the 5 words from the lesson
    const seed = currentDay * 7; 
    const words = [];
    for(let i=0; i<5; i++) {
      words.push(lessonBank[(seed + i) % lessonBank.length]);
    }

    return words.map(word => {
      const isEStoEN = quizDirection === 'ES_TO_EN';
      const question = isEStoEN ? word.es : word.en;
      const answer = isEStoEN ? word.en : word.es;

      // Get 3 wrong distractors
      const distractors = lessonBank
        .filter(w => w.es !== word.es)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(w => isEStoEN ? w.en : w.es);

      const options = [...distractors, answer].sort(() => Math.random() - 0.5);
      return { question, answer, options };
    });
  }, [currentDay, quizDirection]);

  const currentQ = questions[currentIndex];

  const handleAnswer = (option: string) => {
    if (showFeedback) return;
    
    setSelectedAnswer(option);
    setShowFeedback(true);
    
    const isCorrect = option === currentQ.answer;
    if (isCorrect) setScore(s => s + 1);

    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(c => c + 1);
        setSelectedAnswer(null);
        setShowFeedback(false);
      } else {
        // Encode score in URL so Result page can read it without global state bloat
        setLocation(`/result?score=${score + (isCorrect ? 1 : 0)}&total=${questions.length}`);
      }
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col pt-12 px-6 bg-[#F0FDF4]">
      {/* Progress */}
      <div className="h-3 bg-[#E2E8F0] rounded-full overflow-hidden mb-12">
        <motion.div 
          className="h-full bg-[#60A5FA] rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${(currentIndex / questions.length) * 100}%` }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="flex-1 flex flex-col"
        >
          <div className="mb-10 text-center">
            <p className="text-[#64748B] font-bold uppercase tracking-widest text-sm mb-4">
              What does this mean?
            </p>
            <h2 className="text-5xl font-extrabold text-[#1E293B] font-display">
              {currentQ.question}
            </h2>
          </div>

          <div className="space-y-4 mt-auto pb-6">
            {currentQ.options.map((opt, i) => {
              const isSelected = selectedAnswer === opt;
              const isCorrect = opt === currentQ.answer;
              
              let btnClass = "btn-secondary-bubbly w-full justify-start text-left px-6 text-xl h-16";
              
              if (showFeedback) {
                if (isCorrect) {
                  btnClass = "btn-primary-bubbly w-full justify-start text-left px-6 text-xl h-16 pointer-events-none";
                } else if (isSelected) {
                  btnClass = "btn-bubbly bg-[#EF4444] text-white shadow-[0_4px_0_#B91C1C] w-full justify-start text-left px-6 text-xl h-16 pointer-events-none";
                } else {
                  btnClass += " opacity-50 pointer-events-none";
                }
              }

              return (
                <button
                  key={i}
                  onClick={() => handleAnswer(opt)}
                  className={btnClass}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
