import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { BookMarked, CheckCircle2 } from 'lucide-react';
import { b1Topics } from '@/lib/data';
import { useAppState } from '@/hooks/use-app-state';

export function B1() {
  const [, setLocation] = useLocation();
  const { b1Progress } = useAppState();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 pt-12 min-h-full pb-24"
    >
      <div className="mb-8">
        <span className="bg-[#60A5FA]/20 text-[#2563EB] px-3 py-1 rounded-full font-bold text-sm uppercase tracking-wider">
          Intermediate
        </span>
        <h1 className="text-3xl font-extrabold text-[#1E293B] mt-4 mb-2 font-display">
          B1 Grammar 🎓
        </h1>
        <p className="text-[#64748B] font-semibold flex items-center gap-2">
          Content aligned with CEFR framework
        </p>
      </div>

      <div className="space-y-4">
        {b1Topics.map((topic, i) => {
          const isCompleted = b1Progress[topic.id];
          
          return (
            <motion.div 
              key={topic.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setLocation(`/b1/${topic.id}`)}
              className="card-bubbly p-5 flex items-center gap-4 cursor-pointer active:scale-[0.98] transition-all hover:border-[#60A5FA]/50 border-2 border-transparent"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${isCompleted ? 'bg-[#4ADE80]/20 text-[#22C55E]' : 'bg-[#F0FDF4] text-[#60A5FA]'}`}>
                {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : <BookMarked className="w-6 h-6" />}
              </div>
              
              <div className="flex-1">
                <h3 className="text-xl font-bold text-[#1E293B] font-display">{topic.title}</h3>
                <p className="text-[#64748B] text-sm font-semibold line-clamp-1">{topic.explanation}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
