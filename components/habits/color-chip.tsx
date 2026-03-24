import { Pressable, Text, View } from 'react-native';

import { habitTheme } from '@/constants/habit-theme';

export function ColorChip({
  color,
  label,
  selected,
  onPress,
}: {
  color: string;
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        borderRadius: habitTheme.radius.pill,
        borderCurve: 'continuous',
        backgroundColor: selected ? habitTheme.colors.card : habitTheme.colors.surface,
        borderWidth: 1,
        borderColor: selected ? habitTheme.colors.text : 'transparent',
        paddingHorizontal: 14,
        paddingVertical: 10,
        opacity: pressed ? 0.9 : 1,
      })}>
      <View
        style={{
          width: 16,
          height: 16,
          borderRadius: 999,
          backgroundColor: color,
          borderWidth: color === habitTheme.colors.surface ? 1 : 0,
          borderColor: habitTheme.colors.border,
        }}
      />
      <Text
        style={{
          color: habitTheme.colors.text,
          fontFamily: habitTheme.fonts.body,
          fontSize: 14,
          fontWeight: '700',
        }}>
        {label}
      </Text>
    </Pressable>
  );
}
