import type { SQLiteDatabase } from 'expo-sqlite';

import { buildDailyConsistency, buildRecentHeatMap, createStatsSummary } from '@/lib/habit-metrics';
import { getLocalTimestamp, getTodayDateKey } from '@/lib/date';
import type {
  Habit,
  HabitDraft,
  HabitWithTodayState,
  StatsSnapshot,
} from '@/types/habits';

type HabitRow = {
  id: number;
  name: string;
  icon: string;
  color: string;
  created_at: string;
  archived_at: string | null;
};

type HabitWithTodayRow = HabitRow & {
  completed_today: number;
};

type CompletionRow = {
  habit_id: number;
  date_key: string;
};

function mapCompletion(row: CompletionRow) {
  return {
    habitId: row.habit_id,
    dateKey: row.date_key,
  };
}

function mapHabit(row: HabitRow): Habit {
  return {
    id: row.id,
    name: row.name,
    icon: row.icon,
    color: row.color,
    createdAt: row.created_at,
    archivedAt: row.archived_at,
  };
}

export async function listHabitsWithTodayState(
  db: SQLiteDatabase,
  dateKey = getTodayDateKey()
): Promise<HabitWithTodayState[]> {
  const rows = await db.getAllAsync<HabitWithTodayRow>(
    `
      SELECT
        h.id,
        h.name,
        h.icon,
        h.color,
        h.created_at,
        h.archived_at,
        CASE WHEN hc.id IS NULL THEN 0 ELSE 1 END AS completed_today
      FROM habits h
      LEFT JOIN habit_completions hc
        ON hc.habit_id = h.id
        AND hc.date_key = ?
      WHERE h.archived_at IS NULL
        AND substr(h.created_at, 1, 10) = ?
      ORDER BY completed_today ASC, h.created_at DESC
    `,
    dateKey,
    dateKey
  );

  return rows.map((row) => ({
    ...mapHabit(row),
    completedToday: row.completed_today === 1,
  }));
}

export async function getHabitById(db: SQLiteDatabase, habitId: number) {
  const row = await db.getFirstAsync<HabitRow>(
    `
      SELECT id, name, icon, color, created_at, archived_at
      FROM habits
      WHERE id = ?
    `,
    habitId
  );

  return row ? mapHabit(row) : null;
}

export async function createHabit(db: SQLiteDatabase, draft: HabitDraft) {
  await db.runAsync(
    `
      INSERT INTO habits (name, icon, color, created_at)
      VALUES (?, ?, ?, ?)
    `,
    draft.name.trim(),
    draft.icon,
    draft.color,
    getLocalTimestamp()
  );
}

export async function updateHabit(db: SQLiteDatabase, habitId: number, draft: HabitDraft) {
  await db.runAsync(
    `
      UPDATE habits
      SET name = ?, icon = ?, color = ?
      WHERE id = ?
    `,
    draft.name.trim(),
    draft.icon,
    draft.color,
    habitId
  );
}

export async function archiveHabit(db: SQLiteDatabase, habitId: number) {
  await db.runAsync(
    `
      UPDATE habits
      SET archived_at = ?
      WHERE id = ?
    `,
    getLocalTimestamp(),
    habitId
  );
}

export async function toggleHabitCompletion(
  db: SQLiteDatabase,
  habitId: number,
  dateKey = getTodayDateKey()
) {
  const existingRow = await db.getFirstAsync<{ id: number }>(
    `
      SELECT id
      FROM habit_completions
      WHERE habit_id = ?
        AND date_key = ?
    `,
    habitId,
    dateKey
  );

  if (existingRow) {
    await db.runAsync('DELETE FROM habit_completions WHERE id = ?', existingRow.id);
    return false;
  }

  await db.runAsync(
    `
      INSERT INTO habit_completions (habit_id, date_key, completed_at)
      VALUES (?, ?, ?)
    `,
    habitId,
    dateKey,
    getLocalTimestamp()
  );

  return true;
}

export async function getStatsSnapshot(db: SQLiteDatabase, heatMapDays = 91): Promise<StatsSnapshot> {
  const habitRows = await db.getAllAsync<HabitRow>(
    `
      SELECT id, name, icon, color, created_at, archived_at
      FROM habits
      ORDER BY created_at ASC
    `
  );
  const habits = habitRows.map(mapHabit);

  if (habits.length === 0) {
    return {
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
  }

  const completionRows = await db.getAllAsync<CompletionRow>(
    `
      SELECT habit_id, date_key
      FROM habit_completions
      ORDER BY date_key ASC
    `
  );

  const completions = completionRows.map(mapCompletion);
  const heatMap = buildRecentHeatMap(habits, completions, heatMapDays);
  const firstDateKey = habits[0]?.createdAt.slice(0, 10) ?? getTodayDateKey();
  const lifetimeEntries = buildDailyConsistency(habits, completions, firstDateKey, getTodayDateKey());

  return {
    heatMap,
    summary: createStatsSummary(lifetimeEntries),
  };
}
