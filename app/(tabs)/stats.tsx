import { ScrollView, Text, View } from 'react-native';

import { EmptyStateCard } from '@/components/habits/empty-state-card';
import { HeatMap } from '@/components/habits/heat-map';
import { SectionHeader } from '@/components/habits/section-header';
import { StatCard } from '@/components/habits/stat-card';
import { habitTheme } from '@/constants/habit-theme';
import { useHabitData } from '@/hooks/use-habit-data';

function formatPercent(value: number) {
  return `${Math.round(value * 100)}%`;
}

export default function StatsScreen() {
  const { stats, habits } = useHabitData();
  const hasData = stats.heatMap.length > 0;

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{
        padding: habitTheme.spacing.lg,
        paddingBottom: 140,
        gap: habitTheme.spacing.lg,
      }}
      style={{ flex: 1, backgroundColor: habitTheme.colors.background }}>
      <View
        style={{
          borderRadius: 34,
          borderCurve: 'continuous',
          backgroundColor: habitTheme.colors.surfaceMuted,
          padding: habitTheme.spacing.xl,
          gap: 12,
        }}>
        <Text
          selectable
          style={{
            color: habitTheme.colors.textMuted,
            fontFamily: habitTheme.fonts.body,
            fontSize: 15,
            fontWeight: '700',
          }}>
          Last 91 days
        </Text>
        <Text
          selectable
          style={{
            color: habitTheme.colors.text,
            fontFamily: habitTheme.fonts.display,
            fontSize: 34,
            fontWeight: '900',
            letterSpacing: -1.2,
          }}>
          Your consistency is built from repeatable days.
        </Text>
      </View>

      <SectionHeader
        title="Stats"
        subtitle="A full square means every active habit was completed that day."
      />

      {hasData ? (
        <>
          <View style={{ flexDirection: 'row', gap: habitTheme.spacing.md, flexWrap: 'wrap' }}>
            <StatCard
              label="Current streak"
              value={`${stats.summary.currentStreak}`}
              hint="Perfect days in a row."
            />
            <StatCard
              label="Best streak"
              value={`${stats.summary.bestStreak}`}
              hint="Your longest run so far."
            />
          </View>

          <View style={{ flexDirection: 'row', gap: habitTheme.spacing.md, flexWrap: 'wrap' }}>
            <StatCard
              label="Completion rate"
              value={formatPercent(stats.summary.completionRate)}
              hint={`${stats.summary.completedCheckoffs}/${stats.summary.totalCheckoffs} total checkoffs`}
            />
            <StatCard
              label="Perfect days"
              value={`${stats.summary.perfectDays}`}
              hint={`Across ${habits.length} active habits right now.`}
            />
          </View>

          <HeatMap entries={stats.heatMap} />
        </>
      ) : (
        <EmptyStateCard
          title="Stats appear after you start tracking"
          description="Add a habit and mark it done across a few days. The heat map and streak cards will grow from there."
        />
      )}
    </ScrollView>
  );
}
