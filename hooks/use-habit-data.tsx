import {
  createContext,
  ReactNode,
  startTransition,
  use,
  useEffect,
  useState,
} from 'react';
import { useSQLiteContext } from 'expo-sqlite';

import {
  archiveHabit,
  createHabit,
  getHabitById,
  getStatsSnapshot,
  listHabitsWithTodayState,
  toggleHabitCompletion,
  updateHabit,
} from '@/lib/habits-repository';
import type { Habit, HabitDraft, HabitWithTodayState, StatsSnapshot } from '@/types/habits';

type HabitDataContextValue = {
  habits: HabitWithTodayState[];
  stats: StatsSnapshot;
  dataVersion: number;
  isLoading: boolean;
  isSaving: boolean;
  createHabit: (draft: HabitDraft) => Promise<void>;
  updateHabit: (habitId: number, draft: HabitDraft) => Promise<void>;
  archiveHabit: (habitId: number) => Promise<void>;
  toggleHabitCompletion: (habitId: number, dateKey?: string) => Promise<void>;
  getHabitById: (habitId: number) => Promise<Habit | null>;
  getHabitsForDate: (dateKey: string) => Promise<HabitWithTodayState[]>;
  refresh: () => Promise<void>;
};

const HabitDataContext = createContext<HabitDataContextValue | null>(null);

const emptyStats: StatsSnapshot = {
  heatMap: [],
  summary: {
    currentStreak: 0,
    bestStreak: 0,
    completionRate: 0,
    completedCheckoffs: 0,
    totalCheckoffs: 0,
    perfectDays: 0,
  },
};

export function HabitDataProvider({ children }: { children: ReactNode }) {
  const db = useSQLiteContext();
  const [habits, setHabits] = useState<HabitWithTodayState[]>([]);
  const [stats, setStats] = useState<StatsSnapshot>(emptyStats);
  const [dataVersion, setDataVersion] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  async function loadSnapshot() {
    const [nextHabits, nextStats] = await Promise.all([
      listHabitsWithTodayState(db),
      getStatsSnapshot(db),
    ]);

    startTransition(() => {
      setHabits(nextHabits);
      setStats(nextStats);
      setDataVersion((currentValue) => currentValue + 1);
      setIsLoading(false);
    });
  }

  async function runMutation(operation: () => Promise<void>) {
    setIsSaving(true);

    try {
      await operation();
      await loadSnapshot();
    } finally {
      setIsSaving(false);
    }
  }

  useEffect(() => {
    void loadSnapshot();
  }, [db]);

  return (
    <HabitDataContext
      value={{
        habits,
        stats,
        dataVersion,
        isLoading,
        isSaving,
        createHabit: async (draft) => runMutation(() => createHabit(db, draft)),
        updateHabit: async (habitId, draft) => runMutation(() => updateHabit(db, habitId, draft)),
        archiveHabit: async (habitId) => runMutation(() => archiveHabit(db, habitId)),
        toggleHabitCompletion: async (habitId, dateKey) =>
          runMutation(async () => {
            await toggleHabitCompletion(db, habitId, dateKey);
          }),
        getHabitById: async (habitId) => getHabitById(db, habitId),
        getHabitsForDate: async (dateKey) => listHabitsWithTodayState(db, dateKey),
        refresh: async () => loadSnapshot(),
      }}>
      {children}
    </HabitDataContext>
  );
}

export function useHabitData() {
  const context = use(HabitDataContext);

  if (!context) {
    throw new Error('useHabitData must be used within a HabitDataProvider');
  }

  return context;
}
