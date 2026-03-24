import { Platform } from 'react-native';

export const habitTheme = {
  colors: {
    background: '#D8F2CF',
    backgroundGlow: '#C5EABD',
    surface: '#F8FAED',
    surfaceMuted: 'rgba(248, 250, 237, 0.82)',
    card: '#FFFFFF',
    text: '#223233',
    textMuted: '#607067',
    accent: '#50A65C',
    accentStrong: '#3A8848',
    accentSoft: '#E4F4E3',
    border: 'rgba(34, 50, 51, 0.08)',
    tabBar: '#223233',
    tabIcon: '#F8FAED',
    tabIconInactive: 'rgba(248, 250, 237, 0.56)',
    danger: '#C86859',
    success: '#4F9E5B',
    heatMapEmpty: 'rgba(34, 50, 51, 0.08)',
    heatMap1: '#D7EAD5',
    heatMap2: '#BCDEBA',
    heatMap3: '#91CE96',
    heatMap4: '#5CB168',
    heatMap5: '#337F43',
  },
  spacing: {
    xs: 6,
    sm: 10,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 32,
  },
  radius: {
    sm: 14,
    md: 20,
    lg: 28,
    pill: 999,
  },
  shadow: {
    soft: '0 12px 30px rgba(80, 166, 92, 0.14)',
    card: '0 8px 24px rgba(34, 50, 51, 0.08)',
  },
  fonts: Platform.select({
    ios: {
      display: 'ui-rounded',
      body: 'system-ui',
      mono: 'ui-monospace',
    },
    default: {
      display: 'sans-serif',
      body: 'sans-serif',
      mono: 'monospace',
    },
    web: {
      display: "'Avenir Next', 'Trebuchet MS', 'Segoe UI', sans-serif",
      body: "'Avenir Next', 'Segoe UI', sans-serif",
      mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
    },
  }),
} as const;

export const habitAccentOptions = [
  { key: 'leaf', color: '#50A65C', label: 'Leaf' },
  { key: 'mint', color: '#7BC67E', label: 'Mint' },
  { key: 'sage', color: '#9BCB8D', label: 'Sage' },
  { key: 'charcoal', color: '#223233', label: 'Charcoal' },
  { key: 'ivory', color: '#F8FAED', label: 'Ivory' },
] as const;

export const habitIconOptions = ['🚶', '💧', '📚', '🛏️', '🧘', '🍎', '🏃', '🧠'] as const;

export const heatMapColors = [
  habitTheme.colors.heatMapEmpty,
  habitTheme.colors.heatMap1,
  habitTheme.colors.heatMap2,
  habitTheme.colors.heatMap3,
  habitTheme.colors.heatMap4,
  habitTheme.colors.heatMap5,
] as const;
