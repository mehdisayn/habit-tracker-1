import { ActivityIndicator, Pressable, Text } from 'react-native';

import { habitTheme } from '@/constants/habit-theme';

export function PrimaryButton({
  label,
  onPress,
  disabled,
  loading,
  tone = 'accent',
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  tone?: 'accent' | 'neutral' | 'danger';
}) {
  const backgroundColor =
    tone === 'neutral'
      ? habitTheme.colors.surface
      : tone === 'danger'
        ? habitTheme.colors.danger
        : habitTheme.colors.accent;

  const textColor = tone === 'neutral' ? habitTheme.colors.text : habitTheme.colors.surface;

  return (
    <Pressable
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: 56,
        borderRadius: habitTheme.radius.pill,
        borderCurve: 'continuous',
        backgroundColor,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: disabled ? 0.55 : pressed ? 0.9 : 1,
        boxShadow: tone === 'neutral' ? 'none' : habitTheme.shadow.soft,
      })}>
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text
          style={{
            color: textColor,
            fontFamily: habitTheme.fonts.body,
            fontSize: 16,
            fontWeight: '700',
          }}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}
