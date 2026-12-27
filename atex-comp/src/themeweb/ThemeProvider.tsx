import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ThemeContext, type Themew, type ThemeMode } from './ThemeContext';

export interface ThemeProviderProps {
  children: ReactNode;
  defaultMode?: ThemeMode;
  storageKey?: string | null;
}

const isMode = (v: unknown): v is ThemeMode => v === 'light' || v === 'dark' || v === 'system';

const systemTheme = (): Themew =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';

export function ThemeProvider({
  children,
  defaultMode = 'system',
  storageKey = 'atex-theme',
}: ThemeProviderProps) {
  const [mode, setModeState] = useState<ThemeMode>(() => {
    if (storageKey) {
      try {
        const saved = localStorage.getItem(storageKey);
        if (isMode(saved)) return saved;
      } catch {
      }
    }
    return defaultMode;
  });
  const [system, setSystem] = useState<Themew>(systemTheme);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => setSystem(mq.matches ? 'dark' : 'light');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const theme: Themew = mode === 'system' ? system : mode;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const setMode = useCallback(
    (next: ThemeMode) => {
      setModeState(next);
      if (storageKey) {
        try {
          localStorage.setItem(storageKey, next);
        } catch {
        }
      }
    },
    [storageKey],
  );

  const toggle = useCallback(() => setMode(theme === 'dark' ? 'light' : 'dark'), [theme, setMode]);

  const value = useMemo(() => ({ mode, theme, setMode, toggle }), [mode, theme, setMode, toggle]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}