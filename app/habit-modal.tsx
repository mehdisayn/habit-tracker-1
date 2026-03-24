import { useEffect, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

import { ColorChip } from '@/components/habits/color-chip';
import { PrimaryButton } from '@/components/habits/primary-button';
import { SectionHeader } from '@/components/habits/section-header';
import { habitAccentOptions, habitIconOptions, habitTheme } from '@/constants/habit-theme';
import { useHabitData } from '@/hooks/use-habit-data';

export default function HabitModalScreen() {
  const params = useLocalSearchParams<{ habitId?: string }>();
  const habitId = params.habitId ? Number(params.habitId) : null;
  const { createHabit, updateHabit, archiveHabit, getHabitById, isSaving } = useHabitData();
  const [name, setName] = useState('');
  const [icon, setIcon] = useState<string>(habitIconOptions[0]);
  const [color, setColor] = useState<string>(habitAccentOptions[0].color);
  const isEditing = Boolean(habitId);

  useEffect(() => {
    let isMounted = true;

    async function loadHabit() {
      if (!habitId) {
        return;
      }

      const habit = await getHabitById(habitId);
      if (!habit || !isMounted) {
        return;
      }

      setName(habit.name);
      setIcon(habit.icon);
      setColor(habit.color);
    }

    loadHabit();

    return () => {
      isMounted = false;
    };
  }, [getHabitById, habitId]);

  const submitDisabled = name.trim().length === 0;

  async function handleSave() {
    if (submitDisabled) {
      return;
    }

    const draft = {
      name: name.trim(),
      icon,
      color,
    };

    if (habitId) {
      await updateHabit(habitId, draft);
    } else {
      await createHabit(draft);
    }

    router.back();
  }

  function handleDelete() {
    if (!habitId) {
      return;
    }

    Alert.alert('Archive habit?', 'It will disappear from Today but keep its past stats.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Archive',
        style: 'destructive',
        onPress: async () => {
          await archiveHabit(habitId);
          router.back();
        },
      },
    ]);
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'transparent',
        padding: habitTheme.spacing.md,
      }}>
      <View
        style={{
          flex: 1,
          borderRadius: 32,
          borderCurve: 'continuous',
          backgroundColor: habitTheme.colors.background,
          overflow: 'hidden',
        }}>
        <ScrollView
          contentInsetAdjustmentBehavior="automatic"
          contentContainerStyle={{
            padding: habitTheme.spacing.xl,
            paddingBottom: 140,
            gap: habitTheme.spacing.xl,
          }}>
          <SectionHeader
            title={isEditing ? 'Edit habit' : 'New habit'}
            subtitle="Keep it simple: choose a name, an emoji, and one accent color."
          />

          <View style={{ gap: 10 }}>
            <Text
              style={{
                color: habitTheme.colors.textMuted,
                fontFamily: habitTheme.fonts.body,
                fontSize: 13,
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: 0.5,
              }}>
              Habit name
            </Text>
            <TextInput
              autoFocus={!isEditing}
              placeholder="Go for a walk"
              placeholderTextColor="#97A79B"
              value={name}
              onChangeText={setName}
              style={{
                minHeight: 58,
                borderRadius: habitTheme.radius.md,
                borderCurve: 'continuous',
                backgroundColor: habitTheme.colors.surface,
                paddingHorizontal: habitTheme.spacing.md,
                color: habitTheme.colors.text,
                fontFamily: habitTheme.fonts.body,
                fontSize: 17,
                fontWeight: '600',
              }}
            />
          </View>

          <View style={{ gap: 12 }}>
            <Text
              style={{
                color: habitTheme.colors.textMuted,
                fontFamily: habitTheme.fonts.body,
                fontSize: 13,
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: 0.5,
              }}>
              Icon
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
              {habitIconOptions.map((option) => {
                const selected = icon === option;

                return (
                  <Pressable
                    key={option}
                    onPress={() => setIcon(option)}
                    style={({ pressed }) => ({
                      width: 54,
                      height: 54,
                      borderRadius: 18,
                      borderCurve: 'continuous',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: selected ? habitTheme.colors.card : habitTheme.colors.surface,
                      borderWidth: 1,
                      borderColor: selected ? habitTheme.colors.text : 'transparent',
                      opacity: pressed ? 0.9 : 1,
                    })}>
                    <Text style={{ fontSize: 28 }}>{option}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={{ gap: 12 }}>
            <Text
              style={{
                color: habitTheme.colors.textMuted,
                fontFamily: habitTheme.fonts.body,
                fontSize: 13,
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: 0.5,
              }}>
              Accent color
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {habitAccentOptions.map((option) => (
                <ColorChip
                  key={option.key}
                  color={option.color}
                  label={option.label}
                  selected={color === option.color}
                  onPress={() => setColor(option.color)}
                />
              ))}
            </View>
          </View>
        </ScrollView>

        <View
          style={{
            padding: habitTheme.spacing.lg,
            gap: 12,
            backgroundColor: habitTheme.colors.background,
          }}>
          <PrimaryButton
            label={isEditing ? 'Save changes' : 'Create habit'}
            onPress={handleSave}
            disabled={submitDisabled}
            loading={isSaving}
          />
          {isEditing ? (
            <PrimaryButton label="Archive habit" onPress={handleDelete} tone="danger" />
          ) : (
            <PrimaryButton label="Cancel" onPress={() => router.back()} tone="neutral" />
          )}
        </View>
      </View>
    </View>
  );
}
