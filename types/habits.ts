export type Habit = {
  id: number;
  name: string;
  icon: string;
  color: string;
  createdAt: string;
  archivedAt: string | null;
};

export type HabitDraft = {
  name: string;
  icon: string;
  color: string;
};

export type HabitWithTodayState = Habit & {
  completedToday: boolean;
};

export type HabitCompletion = {
  id: number;
  habitId: number;
  dateKey: string;
  completedAt: string;
};

export type DailyConsistency = {
  dateKey: string;
  completedCount: number;
  totalCount: number;
  intensity: number;
  isPerfectDay: boolean;
};

export type StatsSummary = {
  currentStreak: number;
  bestStreak: number;
  completionRate: number;
  completedCheckoffs: number;
  totalCheckoffs: number;
  perfectDays: number;
};

export type StatsSnapshot = {
  heatMap: DailyConsistency[];
  summary: StatsSummary;
};
