import { useState } from 'react';
import { useLocation, useParams } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { b1Topics } from '@/lib/data';
import { useAppState } from '@/hooks/use-app-state';

export function B1Detail() {
  const { id } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { setB1Progress } = useAppState();
  
  const topic = b1Topics.find(t => t.id === id);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizDone, setQuizDone] = useState(false);
  
  // Simple single-question quiz logic for the detail page
  const [selected, setSelected] = useState<number | null>(null);

  if (!topic) return <div>Topic not found</div>;

  const handleAnswer = (index: number) => {
    setSelected(index);
    if (index === topic.quiz[0].correct) {
      setTimeout(() => {
        setQuizDone(true);
        setB1Progress(prev => ({ ...prev, [topic.id]: true }));
      }, 1000);
    }
  };

  return (
    <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="h-full bg-white relative">
      <div className="sticky top-0 bg-white/80 backdrop-blur-md z-20 px-4 py-4 border-b border-gray-100 flex items-center gap-4">
        <button onClick={() => setLocation('/b1')} className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center active:scale-95">
          <ArrowLeft className="w-5 h-5 text-[#1E293B]" />
        </button>
        <h2 className="text-xl font-extrabold font-display truncate">{topic.title}</h2>
      </div>

      <div className="p-6 pb-24">
        {!showQuiz ? (
          <div className="space-y-6">
            <div className="bg-[#F0FDF4] p-5 rounded-2xl border border-[#4ADE80]/20">
              <h3 className="font-bold text-[#22C55E] mb-2 uppercase tracking-wide text-sm">Explanation</h3>
              <p className="text-[#1E293B] font-semibold leading-relaxed">{topic.explanation}</p>
            </div>

            <div>
              <h3 className="font-bold text-[#64748B] mb-4 uppercase tracking-wide text-sm">Examples</h3>
              <div className="space-y-3">
                {topic.examples.map((ex, i) => (
                  <div key={i} className="card-bubbly p-4 bg-gray-50/50">
                    <p className="text-lg font-extrabold text-[#1E293B] font-display">{ex.es}</p>
                    <p className="text-sm text-[#64748B] font-semibold mt-1">{ex.en}</p>
                  </div>
                ))}
              </div>
            </div>

            <button 
              onClick={() => setShowQuiz(true)}
              className="w-full btn-primary-bubbly mt-8"
            >
              Practice Now
            </button>
          </div>
        ) : (
          <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="space-y-8 mt-8">
            {quizDone ? (
              <div className="text-center space-y-6">
                <div className="w-24 h-24 bg-[#4ADE80]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-12 h-12 text-[#22C55E]" />
                </div>
                <h2 className="text-3xl font-extrabold font-display text-[#1E293B]">Topic Mastered!</h2>
                <button onClick={() => setLocation('/b1')} className="w-full btn-primary-bubbly">
                  Back to Topics
                </button>
              </div>
            ) : (
              <>
                <div className="text-center">
                  <p className="text-[#64748B] font-bold mb-4">{topic.quiz[0].q}</p>
                  <h2 className="text-3xl font-extrabold text-[#1E293B] font-display bg-gray-50 py-4 rounded-2xl">
                    {topic.quiz[0].a}
                  </h2>
                </div>

                <div className="space-y-3">
                  {topic.quiz[0].options.map((opt, i) => {
                    const isCorrect = i === topic.quiz[0].correct;
                    const isSelected = selected === i;
                    
                    let cls = "btn-secondary-bubbly w-full h-16 text-xl";
                    if (selected !== null) {
                      if (isCorrect) cls = "btn-primary-bubbly w-full h-16 text-xl pointer-events-none";
                      else if (isSelected) cls = "btn-bubbly bg-[#EF4444] text-white shadow-[0_4px_0_#B91C1C] w-full h-16 text-xl pointer-events-none";
                      else cls += " opacity-50 pointer-events-none";
                    }

                    return (
                      <button key={i} onClick={() => handleAnswer(i)} className={cls}>
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
