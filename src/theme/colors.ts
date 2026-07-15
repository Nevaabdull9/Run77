/**
 * Runs color palettes.
 *
 * dark  = "Night Court" (the main look)
 * light = "Daylight"
 *
 * Green is you, wins and primary actions. Blue is opponents, tiers and Team B.
 * Amber is reserved for win streaks.
 */
export const palettes = {
  dark: {
    background: '#0A0F0D',
    surface: '#111916',
    surfaceRaised: '#16201C',
    border: '#1C2622',
    borderStrong: '#2A3631',
    text: '#EEF5F1',
    textMuted: '#93A39B',
    primary: '#2BE38A',
    onPrimary: '#04140B',
    primarySoft: '#10221A',
    primaryText: '#A8E9C8',
    accent: '#4DA3FF',
    onAccent: '#04101F',
    accentSoft: '#0E1A2A',
    accentText: '#B5D7FF',
    streak: '#FFC58A',
    streakSoft: '#2A1E10',
    danger: '#FF8A80',
  },
  light: {
    background: '#F7FAF8',
    surface: '#FFFFFF',
    surfaceRaised: '#FFFFFF',
    border: '#E2E9E5',
    borderStrong: '#D5DED9',
    text: '#0B1410',
    textMuted: '#5B6B63',
    primary: '#1DBF73',
    onPrimary: '#04140B',
    primarySoft: '#E6F7EE',
    primaryText: '#0B7A49',
    accent: '#2563EB',
    onAccent: '#FFFFFF',
    accentSoft: '#E8F0FE',
    accentText: '#1D4ED8',
    streak: '#B45309',
    streakSoft: '#FEF3E2',
    danger: '#C62828',
  },
} as const;

export type ColorSchemeName = keyof typeof palettes;
export type ColorToken = keyof (typeof palettes)['dark'];
export type Palette = Record<ColorToken, string>;
