import { addDays, buildDateRange, getTodayDateKey, toDateKey } from '@/lib/date';
import type { DailyConsistency, Habit, StatsSummary } from '@/types/habits';

type CompletionRecord = {
  habitId: number;
  dateKey: string;
};

function getHabitStartDate(habit: Habit) {
  return habit.createdAt.slice(0, 10);
}

function getHabitEndDate(habit: Habit) {
  return habit.archivedAt?.slice(0, 10) ?? null;
}

function isHabitActiveOnDate(habit: Habit, dateKey: string) {
  const startDate = getHabitStartDate(habit);
  const endDate = getHabitEndDate(habit);

  if (dateKey < startDate) {
    return false;
  }

  if (endDate && dateKey >= endDate) {
    return false;
  }

  return true;
}

export function buildDailyConsistency(
  habits: Habit[],
  completions: CompletionRecord[],
  startDateKey: string,
  endDateKey: string
): DailyConsistency[] {
  const completionMap = new Map<string, Set<number>>();

  for (const completion of completions) {
    const set = completionMap.get(completion.dateKey) ?? new Set<number>();
    set.add(completion.habitId);
    completionMap.set(completion.dateKey, set);
  }

  return buildDateRange(startDateKey, endDateKey).map((dateKey) => {
    const activeHabits = habits.filter((habit) => isHabitActiveOnDate(habit, dateKey));
    const completionSet = completionMap.get(dateKey) ?? new Set<number>();
    const completedCount = activeHabits.reduce((count, habit) => {
      return count + (completionSet.has(habit.id) ? 1 : 0);
    }, 0);
    const totalCount = activeHabits.length;
    const intensity = totalCount === 0 ? 0 : completedCount / totalCount;

    return {
      dateKey,
      completedCount,
      totalCount,
      intensity,
      isPerfectDay: totalCount > 0 && completedCount === totalCount,
    };
  });
}

export function createStatsSummary(entries: DailyConsistency[]): StatsSummary {
  const activeEntries = entries.filter((entry) => entry.totalCount > 0);
  const totalCheckoffs = activeEntries.reduce((sum, entry) => sum + entry.totalCount, 0);
  const completedCheckoffs = activeEntries.reduce((sum, entry) => sum + entry.completedCount, 0);
  const completionRate = totalCheckoffs === 0 ? 0 : completedCheckoffs / totalCheckoffs;
  const perfectDays = activeEntries.filter((entry) => entry.isPerfectDay).length;

  let currentStreak = 0;
  for (let index = activeEntries.length - 1; index >= 0; index -= 1) {
    if (activeEntries[index]?.isPerfectDay) {
      currentStreak += 1;
      continue;
    }

    break;
  }

  let bestStreak = 0;
  let streak = 0;
  for (const entry of activeEntries) {
    if (entry.isPerfectDay) {
      streak += 1;
      bestStreak = Math.max(bestStreak, streak);
      continue;
    }

    streak = 0;
  }

  return {
    currentStreak,
    bestStreak,
    completionRate,
    completedCheckoffs,
    totalCheckoffs,
    perfectDays,
  };
}

export function buildRecentHeatMap(habits: Habit[], completions: CompletionRecord[], days = 91) {
  const today = new Date();
  const startDateKey = toDateKey(addDays(today, -(days - 1)));
  const endDateKey = getTodayDateKey();

  return buildDailyConsistency(habits, completions, startDateKey, endDateKey);
}
