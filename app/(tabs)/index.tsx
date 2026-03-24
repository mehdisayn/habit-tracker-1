import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';

import { DateStrip } from '@/components/habits/date-strip';
import { EmptyStateCard } from '@/components/habits/empty-state-card';
import { HabitCard } from '@/components/habits/habit-card';
import { PrimaryButton } from '@/components/habits/primary-button';
import { SectionHeader } from '@/components/habits/section-header';
import { habitTheme } from '@/constants/habit-theme';
import { useHabitData } from '@/hooks/use-habit-data';
import { formatLongDate, getTodayDateKey } from '@/lib/date';

export default function HomeScreen() {
  const { habits, isLoading, isSaving, toggleHabitCompletion } = useHabitData();
  const completedCount = habits.filter((habit) => habit.completedToday).length;
  const todayLabel = formatLongDate(getTodayDateKey());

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
          backgroundColor: habitTheme.colors.tabBar,
          padding: habitTheme.spacing.xl,
          gap: habitTheme.spacing.lg,
          boxShadow: habitTheme.shadow.soft,
        }}>
        <View style={{ gap: 8 }}>
          <Text
            selectable
            style={{
              color: '#C8D4CB',
              fontFamily: habitTheme.fonts.body,
              fontSize: 15,
              fontWeight: '600',
            }}>
            {todayLabel}
          </Text>
          <Text
            selectable
            style={{
              color: habitTheme.colors.surface,
              fontFamily: habitTheme.fonts.display,
              fontSize: 46,
              lineHeight: 48,
              fontWeight: '900',
              letterSpacing: -2.2,
            }}>
            GO FOR{'\n'}
            <Text style={{ color: habitTheme.colors.accent }}>BETTER{'\n'}HABITS</Text>
          </Text>
        </View>

        <View
          style={{
            alignSelf: 'flex-start',
            borderRadius: habitTheme.radius.pill,
            borderCurve: 'continuous',
            backgroundColor: habitTheme.colors.surface,
            paddingHorizontal: 18,
            paddingVertical: 12,
          }}>
          <Text
            selectable
            style={{
              color: habitTheme.colors.text,
              fontFamily: habitTheme.fonts.display,
              fontSize: 18,
              fontWeight: '800',
              letterSpacing: -0.4,
            }}>
            {completedCount}/{habits.length || 0} habits done today
          </Text>
        </View>
      </View>

      <DateStrip />

      <SectionHeader
        title="Today"
        subtitle="One tap keeps your routine moving. Long-press or use edit on a card to adjust it."
      />

      {isLoading ? (
        <View style={{ paddingVertical: 40, alignItems: 'center' }}>
          <ActivityIndicator color={habitTheme.colors.accentStrong} size="large" />
        </View>
      ) : habits.length === 0 ? (
        <EmptyStateCard
          title="Start with one gentle habit"
          description="Create your first daily habit and keep the list intentionally small. The app will save everything locally on this device."
        />
      ) : (
        habits.map((habit) => (
          <HabitCard
            key={habit.id}
            habit={habit}
            onToggle={() => toggleHabitCompletion(habit.id)}
            onEdit={() => router.push({ pathname: '/habit-modal', params: { habitId: habit.id } })}
          />
        ))
      )}

      <PrimaryButton
        label={isSaving ? 'Saving...' : '+ New habit'}
        loading={isSaving}
        onPress={() => router.push('/habit-modal')}
      />
    </ScrollView>
  );
}
