import { Pressable, Text, View } from 'react-native';

import { habitTheme } from '@/constants/habit-theme';
import { addDays, fromDateKey, getDayNumber, getShortWeekday, getTodayDateKey, toDateKey } from '@/lib/date';

export function DateStrip({
  centerDateKey,
  onSelectDate,
  onShiftDate,
}: {
  centerDateKey: string;
  onSelectDate: (dateKey: string) => void;
  onShiftDate: (days: number) => void;
}) {
  const today = fromDateKey(centerDateKey);
  const dates = Array.from({ length: 7 }, (_, index) => {
    return toDateKey(addDays(today, index - 3));
  });
  const todayKey = getTodayDateKey();

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
      }}>
      <Pressable
        onPress={() => onShiftDate(-1)}
        style={({ pressed }) => ({
          width: 40,
          height: 40,
          borderRadius: 16,
          borderCurve: 'continuous',
          backgroundColor: habitTheme.colors.surface,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: pressed ? 0.85 : 1,
        })}>
        <Text style={{ color: habitTheme.colors.text, fontSize: 20, fontWeight: '700' }}>{'<'}</Text>
      </Pressable>

      <View style={{ flex: 1, flexDirection: 'row', gap: 10 }}>
      {dates.map((dateKey) => {
        const isToday = dateKey === todayKey;
        const isSelected = dateKey === centerDateKey;

        return (
          <Pressable
            onPress={() => onSelectDate(dateKey)}
            key={dateKey}
            style={({ pressed }) => ({
              flex: 1,
              borderRadius: 22,
              borderCurve: 'continuous',
              backgroundColor: isSelected
                ? habitTheme.colors.tabBar
                : isToday
                  ? habitTheme.colors.accentSoft
                  : habitTheme.colors.surfaceMuted,
              paddingVertical: 10,
              alignItems: 'center',
              gap: 4,
              opacity: pressed ? 0.88 : 1,
            })}>
            <Text
              style={{
                color: isSelected
                  ? habitTheme.colors.surface
                  : isToday
                    ? habitTheme.colors.accentStrong
                    : habitTheme.colors.textMuted,
                fontFamily: habitTheme.fonts.body,
                fontSize: 11,
                fontWeight: '700',
              }}>
              {getShortWeekday(dateKey).slice(0, 2).toUpperCase()}
            </Text>
            <Text
              style={{
                color: isSelected ? habitTheme.colors.surface : habitTheme.colors.text,
                fontFamily: habitTheme.fonts.display,
                fontSize: 18,
                fontWeight: '800',
              }}>
              {getDayNumber(dateKey)}
            </Text>
          </Pressable>
        );
      })}
      </View>

      <Pressable
        onPress={() => onShiftDate(1)}
        style={({ pressed }) => ({
          width: 40,
          height: 40,
          borderRadius: 16,
          borderCurve: 'continuous',
          backgroundColor: habitTheme.colors.surface,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: pressed ? 0.85 : 1,
        })}>
        <Text style={{ color: habitTheme.colors.text, fontSize: 20, fontWeight: '700' }}>{'>'}</Text>
      </Pressable>
    </View>
  );
}
