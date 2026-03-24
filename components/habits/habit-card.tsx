import Animated, { FadeInUp, LinearTransition } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Pressable, Text, View } from 'react-native';

import { habitTheme } from '@/constants/habit-theme';
import type { HabitWithTodayState } from '@/types/habits';

export function HabitCard({
  habit,
  onToggle,
  onEdit,
}: {
  habit: HabitWithTodayState;
  onToggle: () => void;
  onEdit: () => void;
}) {
  return (
    <Animated.View entering={FadeInUp.duration(180)} layout={LinearTransition.duration(160)}>
      <Pressable
        onLongPress={onEdit}
        onPress={async () => {
          if (process.env.EXPO_OS === 'ios') {
            await Haptics.selectionAsync();
          }

          onToggle();
        }}
        style={({ pressed }) => ({
          borderRadius: habitTheme.radius.lg,
          borderCurve: 'continuous',
          backgroundColor: habitTheme.colors.card,
          padding: habitTheme.spacing.lg,
          gap: habitTheme.spacing.md,
          boxShadow: habitTheme.shadow.card,
          opacity: pressed ? 0.96 : 1,
          transform: [{ scale: pressed ? 0.988 : 1 }],
        })}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: habitTheme.spacing.md,
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: habitTheme.spacing.md,
              flex: 1,
            }}>
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: 20,
                borderCurve: 'continuous',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: habit.color,
              }}>
              <Text style={{ fontSize: 28 }}>{habit.icon}</Text>
            </View>

            <View
              style={{
                gap: 4,
                flex: 1,
              }}>
              <Text
                selectable
                style={{
                  color: habitTheme.colors.text,
                  fontFamily: habitTheme.fonts.display,
                  fontSize: 20,
                  fontWeight: '800',
                  letterSpacing: -0.5,
                }}>
                {habit.name}
              </Text>
              <Text
                selectable
                style={{
                  color: habit.completedToday ? habitTheme.colors.success : habitTheme.colors.textMuted,
                  fontFamily: habitTheme.fonts.body,
                  fontSize: 14,
                  fontWeight: '600',
                }}>
                {habit.completedToday ? 'Completed for this day' : 'Tap to mark it done'}
              </Text>
            </View>
          </View>

          <View
            style={{
              width: 42,
              height: 42,
              borderRadius: 16,
              borderCurve: 'continuous',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: habit.completedToday ? habitTheme.colors.accentSoft : habitTheme.colors.surface,
              borderWidth: 1,
              borderColor: habit.completedToday ? habit.color : habitTheme.colors.border,
            }}>
            <Text
              style={{
                fontSize: 20,
                color: habit.completedToday ? habitTheme.colors.accentStrong : habitTheme.colors.textMuted,
              }}>
              {habit.completedToday ? '✓' : '○'}
            </Text>
          </View>
        </View>

        <Pressable
          onPress={onEdit}
          style={({ pressed }) => ({
            alignSelf: 'flex-start',
            borderRadius: habitTheme.radius.pill,
            borderCurve: 'continuous',
            backgroundColor: habitTheme.colors.surface,
            paddingHorizontal: 14,
            paddingVertical: 8,
            opacity: pressed ? 0.9 : 1,
          })}>
          <Text
            style={{
              color: habitTheme.colors.textMuted,
              fontFamily: habitTheme.fonts.body,
              fontSize: 13,
              fontWeight: '700',
            }}>
            Edit habit
          </Text>
        </Pressable>
      </Pressable>
    </Animated.View>
  );
}
