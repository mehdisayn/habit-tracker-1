import { ScrollView, Text, View } from 'react-native';

import { habitTheme, heatMapColors } from '@/constants/habit-theme';
import { formatMonthLabel } from '@/lib/date';
import type { DailyConsistency } from '@/types/habits';

function getIntensityLevel(intensity: number) {
  if (intensity === 0) {
    return 0;
  }
  if (intensity < 0.25) {
    return 1;
  }
  if (intensity < 0.5) {
    return 2;
  }
  if (intensity < 0.75) {
    return 3;
  }
  if (intensity < 1) {
    return 4;
  }
  return 5;
}

export function HeatMap({ entries }: { entries: DailyConsistency[] }) {
  const cellSize = 14;
  const cellGap = 6;
  const weeks: DailyConsistency[][] = [];

  for (let index = 0; index < entries.length; index += 7) {
    weeks.push(entries.slice(index, index + 7));
  }

  return (
    <View
      style={{
        borderRadius: habitTheme.radius.lg,
        borderCurve: 'continuous',
        backgroundColor: habitTheme.colors.surface,
        padding: habitTheme.spacing.lg,
        gap: habitTheme.spacing.md,
        boxShadow: habitTheme.shadow.card,
      }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: habitTheme.spacing.md,
        }}>
        <View style={{ gap: 4 }}>
          <Text
            selectable
            style={{
              color: habitTheme.colors.text,
              fontFamily: habitTheme.fonts.display,
              fontSize: 24,
              fontWeight: '800',
              letterSpacing: -0.7,
            }}>
            Consistency Heat Map
          </Text>
          <Text
            selectable
            style={{
              color: habitTheme.colors.textMuted,
              fontFamily: habitTheme.fonts.body,
              fontSize: 14,
            }}>
            Every square shows how fully you completed your habits that day.
          </Text>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <View style={{ gap: 8, alignItems: 'center' }}>
          <View
            style={{
              width: weeks.length * cellSize + Math.max(weeks.length - 1, 0) * cellGap,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text
              style={{
                color: habitTheme.colors.textMuted,
                fontFamily: habitTheme.fonts.body,
                fontSize: 10,
                fontWeight: '700',
              }}>
              {entries[0] ? formatMonthLabel(entries[0].dateKey) : ''}
            </Text>
            <Text
              style={{
                color: habitTheme.colors.textMuted,
                fontFamily: habitTheme.fonts.body,
                fontSize: 10,
                fontWeight: '700',
              }}>
              {entries.length > 0 ? formatMonthLabel(entries[entries.length - 1]!.dateKey) : ''}
            </Text>
          </View>

          <View style={{ flexDirection: 'row', gap: cellGap, alignSelf: 'center' }}>
            {weeks.map((week, index) => {
              const labelDateKey = week[0]?.dateKey;

              return (
                <View key={`${labelDateKey}-${index}`} style={{ gap: cellGap, alignItems: 'center' }}>
                  {week.map((entry) => (
                    <View
                      key={entry.dateKey}
                      style={{
                        width: cellSize,
                        height: cellSize,
                        borderRadius: 4,
                        backgroundColor: heatMapColors[getIntensityLevel(entry.intensity)],
                      }}
                    />
                  ))}
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 8,
          flexWrap: 'wrap',
        }}>
        <Text
          style={{
            color: habitTheme.colors.textMuted,
            fontFamily: habitTheme.fonts.body,
            fontSize: 12,
          }}>
          Less
        </Text>
        {heatMapColors.map((color, index) => (
          <View
            key={`${color}-${index}`}
            style={{
              width: 16,
              height: 16,
              borderRadius: 5,
              backgroundColor: color,
            }}
          />
        ))}
        <Text
          style={{
            color: habitTheme.colors.textMuted,
            fontFamily: habitTheme.fonts.body,
            fontSize: 12,
          }}>
          More
        </Text>
      </View>
    </View>
  );
}
