import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { palettes, type ColorSchemeName, type Palette } from './colors';

export type Theme = {
  scheme: ColorSchemeName;
  colors: Palette;
};

const ThemeContext = createContext<Theme>({ scheme: 'dark', colors: palettes.dark });

/** Follows the phone's light/dark setting. Runs defaults to dark (Night Court). */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme();
  const scheme: ColorSchemeName = system === 'light' ? 'light' : 'dark';
  const theme = useMemo<Theme>(() => ({ scheme, colors: palettes[scheme] }), [scheme]);
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  return useContext(ThemeContext);
}
