import { Text, View } from 'react-native';

import { habitTheme } from '@/constants/habit-theme';

export function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <View
      style={{
        flex: 1,
        minWidth: 140,
        borderRadius: habitTheme.radius.lg,
        borderCurve: 'continuous',
        backgroundColor: habitTheme.colors.card,
        padding: habitTheme.spacing.lg,
        gap: 8,
        boxShadow: habitTheme.shadow.card,
      }}>
      <Text
        selectable
        style={{
          color: habitTheme.colors.textMuted,
          fontFamily: habitTheme.fonts.body,
          fontSize: 13,
          fontWeight: '700',
          textTransform: 'uppercase',
          letterSpacing: 0.5,
        }}>
        {label}
      </Text>
      <Text
        selectable
        style={{
          color: habitTheme.colors.text,
          fontFamily: habitTheme.fonts.display,
          fontSize: 30,
          fontWeight: '800',
          letterSpacing: -1,
          fontVariant: ['tabular-nums'],
        }}>
        {value}
      </Text>
      <Text
        selectable
        style={{
          color: habitTheme.colors.textMuted,
          fontFamily: habitTheme.fonts.body,
          fontSize: 14,
          lineHeight: 20,
        }}>
        {hint}
      </Text>
    </View>
  );
}
