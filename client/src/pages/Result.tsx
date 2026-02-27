import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Home, Share, Download } from 'lucide-react';
import { useAppState } from '@/hooks/use-app-state';

export function Result() {
  const [, setLocation] = useLocation();
  const { updateStreak, setCurrentDay } = useAppState();

  // Extract score from URL
  const searchParams = new URLSearchParams(window.location.search);
  const score = parseInt(searchParams.get('score') || '0');
  const total = parseInt(searchParams.get('total') || '5');
  const percentage = Math.round((score / total) * 100);

  useEffect(() => {
    // Run streak update logic immediately upon finishing quiz
    updateStreak();
    
    // Auto-advance day for next time
    setCurrentDay(d => d + 1);

    if (percentage > 50) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#4ADE80', '#FBBF24', '#F472B6', '#60A5FA']
      });
    }
  }, []);

  const getMessage = () => {
    if (percentage === 100) return "¡Perfecto! 🌟";
    if (percentage >= 80) return "¡Muy Bien! 🔥";
    if (percentage >= 60) return "Buen Trabajo 👍";
    return "Sigue Practicando 💪";
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="h-full flex flex-col items-center justify-center p-6 bg-[#F0FDF4] relative"
    >
      
      <div className="w-48 h-48 rounded-full border-8 border-[#4ADE80] flex items-center justify-center bg-white shadow-xl relative mb-8">
        <div className="absolute inset-0 rounded-full border-8 border-[#22C55E] opacity-20 animate-ping" />
        <div className="text-center">
          <span className="text-5xl font-extrabold text-[#1E293B]">{score}</span>
          <span className="text-2xl font-bold text-[#64748B]">/{total}</span>
        </div>
      </div>

      <h1 className="text-4xl font-extrabold text-[#1E293B] font-display text-center mb-2">
        {getMessage()}
      </h1>
      <p className="text-lg text-[#64748B] font-bold mb-12">
        Daily streak secured!
      </p>

      <div className="w-full space-y-4">
        <button 
          onClick={() => setLocation('/')}
          className="w-full btn-primary-bubbly text-xl"
        >
          <Home className="w-6 h-6 mr-2" />
          Back to Home
        </button>

        {/* PWA Tip */}
        <div className="mt-8 card-bubbly p-5 bg-gradient-to-br from-white to-[#F0FDF4] border-2 border-[#60A5FA]/20">
          <h3 className="font-bold text-[#60A5FA] flex items-center gap-2 mb-2">
            <Download className="w-5 h-5" />
            Study faster next time!
          </h3>
          <p className="text-[#1E293B] font-semibold text-sm leading-relaxed mb-3">
            You can add SpanishSpark to your home screen for quick offline access.
          </p>
          <div className="text-xs text-[#64748B] space-y-1 font-bold">
            <p>📱 Android: Chrome → ⋮ Menu → "Add to Home Screen"</p>
            <p>🍎 iPhone: Safari → <Share className="inline w-3 h-3" /> Share → "Add to Home Screen"</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
