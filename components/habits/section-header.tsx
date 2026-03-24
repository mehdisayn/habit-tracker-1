import { Text, View } from 'react-native';

import { habitTheme } from '@/constants/habit-theme';

export function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <View style={{ gap: 4 }}>
      <Text
        selectable
        style={{
          color: habitTheme.colors.text,
          fontFamily: habitTheme.fonts.display,
          fontSize: 28,
          fontWeight: '800',
          letterSpacing: -0.8,
        }}>
        {title}
      </Text>
      {subtitle ? (
        <Text
          selectable
          style={{
            color: habitTheme.colors.textMuted,
            fontFamily: habitTheme.fonts.body,
            fontSize: 15,
            lineHeight: 22,
          }}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}
