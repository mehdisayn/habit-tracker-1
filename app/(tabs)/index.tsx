import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeInUp, LinearTransition } from 'react-native-reanimated';

import { DateStrip } from '@/components/habits/date-strip';
import { EmptyStateCard } from '@/components/habits/empty-state-card';
import { HabitCard } from '@/components/habits/habit-card';
import { PrimaryButton } from '@/components/habits/primary-button';
import { SectionHeader } from '@/components/habits/section-header';
import { habitTheme } from '@/constants/habit-theme';
import { useHabitData } from '@/hooks/use-habit-data';
import { addDays, formatLongDate, getTodayDateKey, toDateKey } from '@/lib/date';
import type { HabitWithTodayState } from '@/types/habits';

export default function HomeScreen() {
  const {
    dataVersion,
    getHabitsForDate,
    isLoading,
    isSaving,
    toggleHabitCompletion,
  } = useHabitData();
  const todayDateKey = getTodayDateKey();
  const [selectedDateKey, setSelectedDateKey] = useState(todayDateKey);
  const [visibleHabits, setVisibleHabits] = useState<HabitWithTodayState[]>([]);
  const [filterMode, setFilterMode] = useState<'all' | 'done' | 'todo'>('all');

  useEffect(() => {
    let isActive = true;

    async function loadHabitsForDate() {
      const nextHabits = await getHabitsForDate(selectedDateKey);
      if (isActive) {
        setVisibleHabits(nextHabits);
      }
    }

    void loadHabitsForDate();

    return () => {
      isActive = false;
    };
  }, [dataVersion, getHabitsForDate, selectedDateKey]);

  const completedCount = visibleHabits.filter((habit) => habit.completedToday).length;
  const filteredHabits = useMemo(() => {
    if (filterMode === 'done') {
      return visibleHabits.filter((habit) => habit.completedToday);
    }

    if (filterMode === 'todo') {
      return visibleHabits.filter((habit) => !habit.completedToday);
    }

    return visibleHabits;
  }, [filterMode, visibleHabits]);
  const selectedDateLabel =
    selectedDateKey === todayDateKey ? 'Today' : formatLongDate(selectedDateKey);
  const progressLabel =
    filterMode === 'all'
      ? `${completedCount}/${visibleHabits.length || 0} habits done`
      : filterMode === 'done'
        ? `${completedCount} completed`
        : `${Math.max(visibleHabits.length - completedCount, 0)} left`;

  function cycleFilter() {
    setFilterMode((currentValue) => {
      if (currentValue === 'all') {
        return 'done';
      }

      if (currentValue === 'done') {
        return 'todo';
      }

      return 'all';
    });
  }

  async function handleToggleHabit(habitId: number) {
    await toggleHabitCompletion(habitId, selectedDateKey);
    const nextHabits = await getHabitsForDate(selectedDateKey);
    setVisibleHabits(nextHabits);
  }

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
            {selectedDateLabel}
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
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            alignSelf: 'flex-start',
          }}>
          <Pressable
            onPress={cycleFilter}
            style={({ pressed }) => ({
              borderRadius: habitTheme.radius.pill,
              borderCurve: 'continuous',
              backgroundColor: habitTheme.colors.surface,
              paddingHorizontal: 18,
              paddingVertical: 12,
              opacity: pressed ? 0.9 : 1,
            })}>
            <Text
              selectable
              style={{
                color: habitTheme.colors.text,
                fontFamily: habitTheme.fonts.display,
                fontSize: 18,
                fontWeight: '800',
                letterSpacing: -0.4,
              }}>
              {progressLabel}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => router.push('/habit-modal')}
            style={({ pressed }) => ({
              width: 48,
              height: 48,
              borderRadius: 18,
              borderCurve: 'continuous',
              backgroundColor: habitTheme.colors.accent,
              alignItems: 'center',
              justifyContent: 'center',
              opacity: pressed ? 0.9 : 1,
            })}>
            <Text
              style={{
                color: habitTheme.colors.surface,
                fontSize: 28,
                lineHeight: 28,
                fontWeight: '700',
              }}>
              +
            </Text>
          </Pressable>
        </View>
      </View>

      <DateStrip
        selectedDateKey={selectedDateKey}
        onSelectDate={setSelectedDateKey}
        onShiftWeek={(weeks) =>
          setSelectedDateKey((currentValue) =>
            toDateKey(addDays(new Date(`${currentValue}T00:00:00`), weeks * 7))
          )
        }
      />

      <SectionHeader
        title="Today"
        subtitle="Tap the progress chip to cycle between all, completed, and remaining habits."
      />

      {isLoading ? (
        <View style={{ paddingVertical: 40, alignItems: 'center' }}>
          <ActivityIndicator color={habitTheme.colors.accentStrong} size="large" />
        </View>
      ) : visibleHabits.length === 0 ? (
        <EmptyStateCard
          title="Start with one gentle habit"
          description="Create your first daily habit and keep the list intentionally small. The app will save everything locally on this device."
        />
      ) : filteredHabits.length === 0 ? (
        <EmptyStateCard
          title="Nothing in this filter"
          description="Change the progress chip above to switch between all, completed, and remaining habits."
        />
      ) : (
        <Animated.View entering={FadeInUp.duration(160)} layout={LinearTransition.duration(160)} style={{ gap: habitTheme.spacing.lg }}>
          {filteredHabits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onToggle={() => void handleToggleHabit(habit.id)}
              onEdit={() => router.push({ pathname: '/habit-modal', params: { habitId: habit.id } })}
            />
          ))}
        </Animated.View>
      )}

      <PrimaryButton
        label={isSaving ? 'Saving...' : '+ New habit'}
        loading={isSaving}
        onPress={() => router.push('/habit-modal')}
      />
    </ScrollView>
  );
}
