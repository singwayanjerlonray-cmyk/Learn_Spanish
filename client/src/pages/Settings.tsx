import { motion } from 'framer-motion';
import { useAppState } from '@/hooks/use-app-state';
import { Settings as SettingsIcon, Crown, ArrowRightLeft } from 'lucide-react';

export function Settings() {
  const { quizDirection, setQuizDirection, isPaidUser, setIsPaidUser } = useAppState();

  const toggleDirection = () => {
    setQuizDirection(d => d === 'ES_TO_EN' ? 'EN_TO_ES' : 'ES_TO_EN');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 pt-12 min-h-full bg-[#F0FDF4]"
    >
      <div className="mb-8 flex items-center gap-3">
        <SettingsIcon className="w-8 h-8 text-[#1E293B]" />
        <h1 className="text-3xl font-extrabold text-[#1E293B] font-display">Settings</h1>
      </div>

      <div className="space-y-6">
        
        {/* Quiz Direction Toggle */}
        <div className="card-bubbly p-5 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-[#1E293B] text-lg">Quiz Direction</h3>
            <p className="text-sm text-[#64748B] font-semibold mt-1">
              {quizDirection === 'ES_TO_EN' ? 'Spanish → English' : 'English → Spanish'}
            </p>
          </div>
          <button 
            onClick={toggleDirection}
            className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center active:scale-95 transition-transform"
          >
            <ArrowRightLeft className="w-6 h-6 text-[#1E293B]" />
          </button>
        </div>

        {/* Pro Mode Toggle */}
        <div className={`card-bubbly p-5 border-2 transition-colors ${isPaidUser ? 'border-[#FBBF24] bg-yellow-50/30' : 'border-transparent'}`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Crown className={`w-6 h-6 ${isPaidUser ? 'text-[#FBBF24]' : 'text-gray-400'}`} />
              <h3 className="font-bold text-[#1E293B] text-lg">Pro Mode</h3>
            </div>
            
            {/* Custom Toggle Switch */}
            <button 
              onClick={() => setIsPaidUser(!isPaidUser)}
              className={`w-14 h-8 rounded-full p-1 transition-colors relative ${isPaidUser ? 'bg-[#4ADE80]' : 'bg-gray-300'}`}
            >
              <motion.div 
                className="w-6 h-6 bg-white rounded-full shadow-sm"
                animate={{ x: isPaidUser ? 24 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
          </div>
          <p className="text-sm text-[#64748B] font-semibold leading-relaxed">
            Support the app and remove dummy advertisements. This is locally saved.
          </p>
        </div>

        {/* Dummy Ad Banner (shows only to free users) */}
        {!isPaidUser && (
          <div className="mt-12 bg-gray-200 border-2 border-dashed border-gray-300 rounded-xl p-6 text-center text-gray-500 font-bold">
            <p className="mb-1">📢 Advertisement</p>
            <p className="text-xs font-normal">Upgrade to Pro to remove ads</p>
          </div>
        )}

      </div>
    </motion.div>
  );
}
