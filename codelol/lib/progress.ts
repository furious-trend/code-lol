// agent-notes: { ctx: "Progress tracking for problems, lessons, quizzes, and dual-gate module completion", deps: ["./supabase/client"], state: active, last: "sato@2026-10-28" }
import { createClient } from './supabase/client';

interface CompletionOptions {
  solveTimeMs?: number;
  timeComplexity?: string;
  spaceComplexity?: string;
  pointsAwarded?: number;
}

export type ModuleCompletionStatus =
  | 'not_started'
  | 'lesson_read'
  | 'challenge_solved'
  | 'completed';

/**
 * Returns the granular 3-step completion state of a module:
 * - 'not_started': neither lesson nor challenge completed
 * - 'lesson_read': only the curriculum lesson read
 * - 'challenge_solved': only the coding challenge passed
 * - 'completed': both lesson read and coding challenge solved (100% mastery)
 */
export function getModuleCompletionStatus(
  moduleId: string,
  problemId: string,
  language: string,
  learnedTopicIds: Set<string>,
  solvedProblemIds: Set<string>
): ModuleCompletionStatus {
  const isLessonRead = learnedTopicIds.has(moduleId);
  const isProblemSolved =
    solvedProblemIds.has(problemId) ||
    solvedProblemIds.has(`${problemId}-${language}`) ||
    solvedProblemIds.has(problemId.replace(`-${language}`, ''));

  if (isLessonRead && isProblemSolved) return 'completed';
  if (isLessonRead) return 'lesson_read';
  if (isProblemSolved) return 'challenge_solved';
  return 'not_started';
}

/**
 * Evaluates whether a module is 100% complete by verifying that
 * both the curriculum lesson was learned and the coding challenge was solved.
 */
export function isModuleComplete(
  moduleId: string,
  problemId: string,
  language: string,
  learnedTopicIds: Set<string>,
  solvedProblemIds: Set<string>
): boolean {
  return (
    getModuleCompletionStatus(moduleId, problemId, language, learnedTopicIds, solvedProblemIds) ===
    'completed'
  );
}

export interface DailyWorkoutState {
  streak: number;
  lastDate: string;
  todayPrograms: number;
  todayLearning: number;
}

const DAILY_STREAK_KEY = 'codelol_daily_streak';

function getLocalDateStr(offsetDays: number = 0): string {
  const d = new Date(Date.now() + offsetDays * 86400000);
  return d.toISOString().split('T')[0];
}

export function isStreakDateAlive(lastDate?: string | null): boolean {
  if (!lastDate) return false;
  const today = getLocalDateStr(0);
  const yesterday = getLocalDateStr(-1);
  return lastDate === today || lastDate === yesterday;
}

export function getEffectiveStreak(streak: number, lastDate?: string | null): number {
  if (!lastDate) return Math.max(0, Number(streak) || 0);
  return isStreakDateAlive(lastDate) ? Math.max(0, Number(streak) || 0) : 0;
}

export function getDailyWorkoutState(): DailyWorkoutState {
  if (typeof window === 'undefined') {
    return { streak: 0, lastDate: '', todayPrograms: 0, todayLearning: 0 };
  }
  const today = getLocalDateStr(0);
  const yesterday = getLocalDateStr(-1);
  try {
    const raw = localStorage.getItem(DAILY_STREAK_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<DailyWorkoutState>;
      const lastDate = parsed.lastDate || '';
      const isActiveToday = lastDate === today;
      const isAlive = isActiveToday || lastDate === yesterday;
      return {
        streak: isAlive ? Math.max(0, Number(parsed.streak) || 0) : 0,
        lastDate,
        todayPrograms: isActiveToday ? Math.max(0, Number(parsed.todayPrograms) || 0) : 0,
        todayLearning: isActiveToday ? Math.max(0, Number(parsed.todayLearning) || 0) : 0,
      };
    }
    const legacyRaw = localStorage.getItem('userProfile');
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw);
      const lastDate = legacy.last_activity_date || '';
      const isAlive = lastDate === today || lastDate === yesterday;
      return {
        streak: isAlive ? Math.max(0, Number(legacy.current_streak) || 0) : 0,
        lastDate,
        todayPrograms: 0,
        todayLearning: 0,
      };
    }
  } catch {}
  return { streak: 0, lastDate: '', todayPrograms: 0, todayLearning: 0 };
}

/**
 * Maintains daily streaks purely from daily workouts in programs and learning (not XP).
 */
export async function recordDailyWorkoutStreak(kind: 'program' | 'learning'): Promise<DailyWorkoutState> {
  const today = getLocalDateStr(0);
  const yesterday = getLocalDateStr(-1);
  const prev = getDailyWorkoutState();

  let newStreak = prev.streak;
  if (prev.lastDate === today) {
    newStreak = Math.max(1, prev.streak);
  } else if (prev.lastDate === yesterday) {
    newStreak = prev.streak + 1;
  } else {
    newStreak = 1;
  }

  const nextState: DailyWorkoutState = {
    streak: newStreak,
    lastDate: today,
    todayPrograms: (prev.lastDate === today ? prev.todayPrograms : 0) + (kind === 'program' ? 1 : 0),
    todayLearning: (prev.lastDate === today ? prev.todayLearning : 0) + (kind === 'learning' ? 1 : 0),
  };

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(DAILY_STREAK_KEY, JSON.stringify(nextState));
      const legacyRaw = localStorage.getItem('userProfile');
      const legacy = legacyRaw ? JSON.parse(legacyRaw) : { levels_completed: 0 };
      localStorage.setItem(
        'userProfile',
        JSON.stringify({
          ...legacy,
          current_streak: newStreak,
          last_activity_date: today,
        })
      );
      window.dispatchEvent(new Event('codelol-progress-update'));
    } catch {}
  }

  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (user && user.id !== 'local-guest') {
      await supabase
        .from('profiles')
        .update({ current_streak: newStreak, last_activity_date: today })
        .eq('id', user.id);
    }
  } catch {}

  return nextState;
}

/**
 * Marks a problem as completed for the current user.
 * Falls back to localStorage if the user is not logged in.
 */
export async function saveProblemCompletion(problemId: string, options?: CompletionOptions, language: string = 'javascript') {
  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
      const actualProblemId = language === 'python' ? `${problemId}-python` : problemId;
      await supabase.from('problem_completions').upsert({
        user_id: user.id,
        problem_id: actualProblemId,
        completed_at: new Date().toISOString(),
        ...(options?.solveTimeMs !== undefined && { solve_time_ms: options.solveTimeMs }),
        ...(options?.timeComplexity && { time_complexity: options.timeComplexity }),
        ...(options?.spaceComplexity && { space_complexity: options.spaceComplexity }),
        ...(options?.pointsAwarded !== undefined && { points_awarded: options.pointsAwarded }),
      }, { onConflict: 'user_id, problem_id' });
    }

    // Always fallback/sync with local storage
    const localKey = language === 'python' ? 'completedProblems_python' : 'completedProblems';
    const saved = localStorage.getItem(localKey);
    const completed = saved ? JSON.parse(saved) : [];
    if (!completed.includes(problemId)) {
      completed.push(problemId);
      localStorage.setItem(localKey, JSON.stringify(completed));
    }

    await recordDailyWorkoutStreak('program');
  } catch (err) {
    console.error('Error saving problem completion:', err);
  }
}

/**
 * Updates the user's current level and tier for the lesson progression.
 */
export async function saveLessonProgress(currentLevel: number, language: string = 'javascript') {
  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
      const nextLevel = currentLevel + 1;
      const nextTier = nextLevel <= 25 ? 'Beginner' : nextLevel <= 50 ? 'Intermediate' : 'Expert';
      
      const levelCol = language === 'python' ? 'python_current_level' : 'current_level';
      const tierCol = language === 'python' ? 'python_current_tier' : 'current_tier';
      const completedCol = language === 'python' ? 'python_levels_completed' : 'levels_completed';

      await supabase.from('profiles').update({
        [levelCol]: nextLevel,
        [tierCol]: nextTier
      }).eq('id', user.id);
      
      // Update levels_completed as well to not break legacy tracking
      const { data: profile } = await supabase.from('profiles').select(completedCol).eq('id', user.id).single();
      const currentCompleted = (profile as any)?.[completedCol] || 0;
      if (currentCompleted < currentLevel) {
        await supabase.from('profiles').update({ [completedCol]: currentLevel }).eq('id', user.id);
      }
    }

    await recordDailyWorkoutStreak('learning');
  } catch (err) {
    console.error('Error saving lesson progress:', err);
  }
}

/**
 * Updates the user's quiz streak and levels completed.
 */
export async function saveQuizProgress(language: string = 'javascript') {
  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    let currentLevels = 0;
    let currentStreak = 0;
    let lastActivity = '';
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    const completedCol = language === 'python' ? 'python_levels_completed' : 'levels_completed';
    const localProfileKey = language === 'python' ? 'userProfile_python' : 'userProfile';

    if (user) {
      const { data: profile } = await supabase
        .from('profiles')
        .select(`${completedCol}, current_streak`)
        .eq('id', user.id)
        .single();

      currentLevels = (profile as any)?.[completedCol] || 0;
      currentStreak = profile?.current_streak || 0;

      let newStreak = currentStreak;
      if (lastActivity === yesterday) {
        newStreak += 1;
      } else if (lastActivity !== today) {
        newStreak = 1; // Reset if older than yesterday or no activity
      }

      await supabase.from('profiles').upsert({
        id: user.id,
        [completedCol]: currentLevels + 1,
        current_streak: newStreak,
      });
      
      currentStreak = newStreak;
    } else {
      const localStr = localStorage.getItem(localProfileKey);
      const local = localStr ? JSON.parse(localStr) : { levels_completed: 0, current_streak: 0, last_activity_date: '' };
      currentLevels = local.levels_completed || 0;
      currentStreak = local.current_streak || 0;
      lastActivity = local.last_activity_date || '';

      if (lastActivity === yesterday) {
        currentStreak += 1;
      } else if (lastActivity !== today) {
        currentStreak = 1;
      }
    }

    // Always update local storage as a fallback
    localStorage.setItem(localProfileKey, JSON.stringify({
      levels_completed: currentLevels + 1,
      current_streak: currentStreak,
      last_activity_date: today,
    }));

    await recordDailyWorkoutStreak('learning');
  } catch (err) {
    console.error('Error saving quiz progress:', err);
  }
}
