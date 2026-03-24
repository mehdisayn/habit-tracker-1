import { Icon, Label, NativeTabs } from 'expo-router/unstable-native-tabs';

import { habitTheme } from '@/constants/habit-theme';

export default function TabLayout() {
  return (
    <NativeTabs
      tintColor={habitTheme.colors.accent}
      backgroundColor={habitTheme.colors.tabBar}
      badgeBackgroundColor={habitTheme.colors.accent}>
      <NativeTabs.Trigger name="index">
        <Icon sf={{ default: 'house', selected: 'house.fill' }} />
        <Label>Today</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="stats">
        <Icon sf={{ default: 'chart.bar.xaxis', selected: 'chart.bar.xaxis.ascending' }} />
        <Label>Stats</Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
