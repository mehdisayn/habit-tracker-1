import { Text, View } from 'react-native';

import { habitTheme } from '@/constants/habit-theme';
import { addDays, getDayNumber, getShortWeekday, getTodayDateKey, toDateKey } from '@/lib/date';

export function DateStrip() {
  const today = new Date();
  const dates = Array.from({ length: 7 }, (_, index) => {
    return toDateKey(addDays(today, index - 3));
  });
  const todayKey = getTodayDateKey();

  return (
    <View
      style={{
        flexDirection: 'row',
        gap: 10,
      }}>
      {dates.map((dateKey) => {
        const isToday = dateKey === todayKey;

        return (
          <View
            key={dateKey}
            style={{
              flex: 1,
              borderRadius: 22,
              borderCurve: 'continuous',
              backgroundColor: isToday ? habitTheme.colors.tabBar : habitTheme.colors.surfaceMuted,
              paddingVertical: 10,
              alignItems: 'center',
              gap: 4,
            }}>
            <Text
              style={{
                color: isToday ? habitTheme.colors.surface : habitTheme.colors.textMuted,
                fontFamily: habitTheme.fonts.body,
                fontSize: 11,
                fontWeight: '700',
              }}>
              {getShortWeekday(dateKey).slice(0, 2).toUpperCase()}
            </Text>
            <Text
              style={{
                color: isToday ? habitTheme.colors.surface : habitTheme.colors.text,
                fontFamily: habitTheme.fonts.display,
                fontSize: 18,
                fontWeight: '800',
              }}>
              {getDayNumber(dateKey)}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
