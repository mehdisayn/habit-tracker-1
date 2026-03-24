import { useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';

import { habitTheme } from '@/constants/habit-theme';
import {
  formatMonthYear,
  formatShortMonthDay,
  getDayNumber,
  getShortWeekday,
  getTodayDateKey,
  getWeekDates,
  getWeeksForMonth,
  fromDateKey,
  startOfWeek,
  toDateKey,
} from '@/lib/date';
import { IconSymbol } from '@/components/ui/icon-symbol';

export function DateStrip({
  selectedDateKey,
  onSelectDate,
  onShiftWeek,
}: {
  selectedDateKey: string;
  onSelectDate: (dateKey: string) => void;
  onShiftWeek: (weeks: number) => void;
}) {
  const dates = getWeekDates(selectedDateKey);
  const todayKey = getTodayDateKey();
  const [weekPickerOpen, setWeekPickerOpen] = useState(false);
  const selectedWeekStartKey = toDateKey(startOfWeek(fromDateKey(selectedDateKey)));
  const monthWeeks = getWeeksForMonth(selectedDateKey);
  const selectedWeekIndex = monthWeeks.findIndex((week) => week.startDateKey === selectedWeekStartKey);

  return (
    <>
      <View
        style={{
          borderRadius: 30,
          borderCurve: 'continuous',
          backgroundColor: habitTheme.colors.surface,
          padding: 16,
          gap: 14,
          boxShadow: habitTheme.shadow.card,
        }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ flex: 1, gap: 2 }}>
            <Text
              selectable
              style={{
                color: habitTheme.colors.text,
                fontFamily: habitTheme.fonts.display,
                fontSize: 22,
                fontWeight: '800',
                letterSpacing: -0.5,
              }}>
              {formatMonthYear(selectedDateKey)}
            </Text>
            <Text
              selectable
              style={{
                color: habitTheme.colors.textMuted,
                fontFamily: habitTheme.fonts.body,
                fontSize: 13,
                fontWeight: '600',
              }}>
              {selectedWeekIndex >= 0 ? `Week ${selectedWeekIndex + 1}` : 'This week'}
            </Text>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Pressable
              onPress={() => onShiftWeek(-1)}
              style={({ pressed }) => ({
                width: 42,
                height: 42,
                borderRadius: 16,
                borderCurve: 'continuous',
                backgroundColor: habitTheme.colors.surfaceMuted,
                alignItems: 'center',
                justifyContent: 'center',
                opacity: pressed ? 0.82 : 1,
              })}>
              <IconSymbol name="chevron.left" size={22} color={habitTheme.colors.text} />
            </Pressable>

            <Pressable
              onPress={() => onShiftWeek(1)}
              style={({ pressed }) => ({
                width: 42,
                height: 42,
                borderRadius: 16,
                borderCurve: 'continuous',
                backgroundColor: habitTheme.colors.surfaceMuted,
                alignItems: 'center',
                justifyContent: 'center',
                opacity: pressed ? 0.82 : 1,
              })}>
              <IconSymbol name="chevron.right" size={22} color={habitTheme.colors.text} />
            </Pressable>

            <Pressable
              onPress={() => setWeekPickerOpen(true)}
              style={({ pressed }) => ({
                width: 46,
                height: 46,
                borderRadius: 18,
                borderCurve: 'continuous',
                backgroundColor: habitTheme.colors.tabBar,
                alignItems: 'center',
                justifyContent: 'center',
                opacity: pressed ? 0.88 : 1,
              })}>
              <IconSymbol name="calendar" size={22} color={habitTheme.colors.surface} />
            </Pressable>
          </View>
        </View>

        <View style={{ flexDirection: 'row', gap: 8 }}>
          {dates.map((dateKey) => {
            const isToday = dateKey === todayKey;
            const isSelected = dateKey === selectedDateKey;

            return (
              <Pressable
                onPress={() => onSelectDate(dateKey)}
                key={dateKey}
                style={({ pressed }) => ({
                  flex: 1,
                  minWidth: 0,
                  borderRadius: 20,
                  borderCurve: 'continuous',
                  backgroundColor: isSelected
                    ? habitTheme.colors.tabBar
                    : isToday
                      ? habitTheme.colors.accentSoft
                      : '#EEF4E7',
                  paddingVertical: 12,
                  alignItems: 'center',
                  gap: 4,
                  opacity: pressed ? 0.88 : 1,
                })}>
                <Text
                  selectable
                  style={{
                    color: isSelected
                      ? 'rgba(248, 250, 237, 0.72)'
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
                  selectable
                  style={{
                    color: isSelected ? habitTheme.colors.surface : habitTheme.colors.text,
                    fontFamily: habitTheme.fonts.display,
                    fontSize: 18,
                    fontWeight: '800',
                    fontVariant: ['tabular-nums'],
                  }}>
                  {getDayNumber(dateKey)}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <Modal
        animationType="fade"
        transparent
        visible={weekPickerOpen}
        onRequestClose={() => setWeekPickerOpen(false)}>
        <Pressable
          onPress={() => setWeekPickerOpen(false)}
          style={{
            flex: 1,
            backgroundColor: 'rgba(34, 50, 51, 0.18)',
            justifyContent: 'center',
            padding: 20,
          }}>
          <Pressable
            onPress={() => {}}
            style={{
              borderRadius: 28,
              borderCurve: 'continuous',
              backgroundColor: habitTheme.colors.surface,
              padding: 20,
              gap: 12,
              boxShadow: habitTheme.shadow.soft,
            }}>
            <Text
              selectable
              style={{
                color: habitTheme.colors.text,
                fontFamily: habitTheme.fonts.display,
                fontSize: 24,
                fontWeight: '800',
              }}>
              Choose a week
            </Text>
            <Text
              selectable
              style={{
                color: habitTheme.colors.textMuted,
                fontFamily: habitTheme.fonts.body,
                fontSize: 14,
                fontWeight: '600',
              }}>
              {formatMonthYear(selectedDateKey)}
            </Text>

            {monthWeeks.map((week, index) => {
              const isActive = week.startDateKey === selectedWeekStartKey;

              return (
                <Pressable
                  key={week.startDateKey}
                  onPress={() => {
                    onSelectDate(week.startDateKey);
                    setWeekPickerOpen(false);
                  }}
                  style={({ pressed }) => ({
                    borderRadius: 20,
                    borderCurve: 'continuous',
                    backgroundColor: isActive ? habitTheme.colors.tabBar : '#EEF4E7',
                    paddingHorizontal: 16,
                    paddingVertical: 14,
                    gap: 4,
                    opacity: pressed ? 0.9 : 1,
                  })}>
                  <Text
                    selectable
                    style={{
                      color: isActive ? habitTheme.colors.surface : habitTheme.colors.text,
                      fontFamily: habitTheme.fonts.display,
                      fontSize: 17,
                      fontWeight: '800',
                    }}>
                    {`Week ${index + 1}`}
                  </Text>
                  <Text
                    selectable
                    style={{
                      color: isActive ? 'rgba(248, 250, 237, 0.74)' : habitTheme.colors.textMuted,
                      fontFamily: habitTheme.fonts.body,
                      fontSize: 13,
                      fontWeight: '600',
                    }}>
                    {`${formatShortMonthDay(week.startDateKey)} - ${formatShortMonthDay(week.endDateKey)}`}
                  </Text>
                </Pressable>
              );
            })}
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
