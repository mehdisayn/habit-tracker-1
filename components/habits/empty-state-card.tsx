import { Text, View } from 'react-native';

import { habitTheme } from '@/constants/habit-theme';

export function EmptyStateCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <View
      style={{
        borderRadius: habitTheme.radius.lg,
        borderCurve: 'continuous',
        backgroundColor: habitTheme.colors.surface,
        padding: habitTheme.spacing.xl,
        gap: habitTheme.spacing.sm,
        boxShadow: habitTheme.shadow.card,
      }}>
      <Text
        selectable
        style={{
          color: habitTheme.colors.text,
          fontFamily: habitTheme.fonts.display,
          fontSize: 24,
          fontWeight: '800',
          letterSpacing: -0.7,
        }}>
        {title}
      </Text>
      <Text
        selectable
        style={{
          color: habitTheme.colors.textMuted,
          fontFamily: habitTheme.fonts.body,
          fontSize: 15,
          lineHeight: 22,
        }}>
        {description}
      </Text>
    </View>
  );
}
