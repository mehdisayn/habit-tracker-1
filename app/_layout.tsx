import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { HabitDataProvider } from '@/hooks/use-habit-data';
import { DATABASE_NAME, migrateDbIfNeeded } from '@/lib/database';
import { habitTheme } from '@/constants/habit-theme';

export const unstable_settings = {
  anchor: '(tabs)',
};

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: habitTheme.colors.background,
    card: habitTheme.colors.surface,
    text: habitTheme.colors.text,
    primary: habitTheme.colors.accent,
    border: 'transparent',
    notification: habitTheme.colors.accent,
  },
};

export default function RootLayout() {
  return (
    <ThemeProvider value={navigationTheme}>
      <SQLiteProvider databaseName={DATABASE_NAME} onInit={migrateDbIfNeeded}>
        <HabitDataProvider>
          <Stack screenOptions={{ contentStyle: { backgroundColor: habitTheme.colors.background } }}>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen
              name="habit-modal"
              options={{
                title: '',
                presentation: 'formSheet',
                headerTransparent: true,
                contentStyle: { backgroundColor: 'transparent' },
                sheetGrabberVisible: true,
                sheetAllowedDetents: [0.72, 0.96],
              }}
            />
          </Stack>
          <StatusBar style="dark" />
        </HabitDataProvider>
      </SQLiteProvider>
    </ThemeProvider>
  );
}
