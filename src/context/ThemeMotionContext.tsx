import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type ThemeMode = 'light' | 'dark';

interface ThemeMotionContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  motionEnabled: boolean;
  toggleMotion: () => void;
}

const ThemeMotionContext = createContext<ThemeMotionContextValue | null>(null);

const THEME_KEY = 'dsk_career_theme_v1';
const MOTION_KEY = 'dsk_career_motion_v1';

export function ThemeMotionProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [motionEnabled, setMotionEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      const saved = localStorage.getItem(MOTION_KEY);
      if (saved === 'paused') return false;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
      return true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-motion', motionEnabled ? 'active' : 'paused');
    try {
      localStorage.setItem(MOTION_KEY, motionEnabled ? 'active' : 'paused');
    } catch {
      // ignore
    }
  }, [motionEnabled]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  const toggleMotion = () => setMotionEnabled((prev) => !prev);

  return (
    <ThemeMotionContext.Provider value={{ theme, toggleTheme, motionEnabled, toggleMotion }}>
      {children}
    </ThemeMotionContext.Provider>
  );
}

export function useThemeMotion() {
  const ctx = useContext(ThemeMotionContext);
  if (!ctx) {
    throw new Error('useThemeMotion must be used inside ThemeMotionProvider');
  }
  return ctx;
}
