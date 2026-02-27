import { useLocalStorage } from './use-local-storage';
import { useCallback } from 'react';

export function useAppState() {
  const [streak, setStreak] = useLocalStorage('streak', 1);
  const [longestStreak, setLongestStreak] = useLocalStorage('longestStreak', 1);
  const [lastStudyDate, setLastStudyDate] = useLocalStorage<string | null>('lastStudyDate', null);
  
  const [currentDay, setCurrentDay] = useLocalStorage('currentDay', 1);
  const [lessonProgress, setLessonProgress] = useLocalStorage<Record<string, boolean>>('lessonProgress', {});
  
  const [quizScores, setQuizScores] = useLocalStorage<number[]>('quizScores', []);
  const [quizDirection, setQuizDirection] = useLocalStorage<'ES_TO_EN' | 'EN_TO_ES'>('quizDirection', 'ES_TO_EN');
  
  const [isPaidUser, setIsPaidUser] = useLocalStorage('isPaidUser', false);
  const [bonusLesson, setBonusLesson] = useLocalStorage('bonusLesson', false);
  const [b1Progress, setB1Progress] = useLocalStorage<Record<string, boolean>>('b1Progress', {});

  // The critical streak logic from the prompt
  const updateStreak = useCallback(() => {
    const today = new Date().toDateString();
    
    setLastStudyDate(prevDate => {
      if (prevDate === null) {
        // First time ever
        setStreak(1);
      } else if (prevDate !== today) {
        const last = new Date(prevDate);
        const now = new Date(today);
        const diffDays = Math.round((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
          setStreak(s => {
            const newStreak = s + 1;
            setLongestStreak(l => Math.max(l, newStreak));
            return newStreak;
          });
        } else {
          setStreak(1);
        }
      }
      return today; // update the last study date
    });
  }, [setLastStudyDate, setStreak, setLongestStreak]);

  return {
    streak,
    longestStreak,
    lastStudyDate,
    currentDay,
    lessonProgress,
    quizScores,
    quizDirection,
    isPaidUser,
    bonusLesson,
    b1Progress,
    
    setStreak,
    setCurrentDay,
    setLessonProgress,
    setQuizScores,
    setQuizDirection,
    setIsPaidUser,
    setBonusLesson,
    setB1Progress,
    
    updateStreak
  };
}
