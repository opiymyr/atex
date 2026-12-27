import { createContext } from 'react';

export type Themew = 'light' | 'dark';
export type ThemeMode = Themew | 'system';

export interface ThemeContextValue {
  mode: ThemeMode;
  theme: Themew;
  setMode: (mode: ThemeMode) => void;
  toggle: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);