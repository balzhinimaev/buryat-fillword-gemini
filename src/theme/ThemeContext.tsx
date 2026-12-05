// src/theme/ThemeContext.tsx
import React, { createContext, useContext, useMemo, useEffect } from 'react';
import { getTheme, themes, isDarkTheme, type ThemeConfig } from './index';
import type { ThemeId } from '../types';

interface ThemeContextValue {
  theme: ThemeConfig;
  themeId: ThemeId;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

interface ThemeProviderProps {
  themeId: ThemeId;
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ themeId, children }) => {
  const resolvedId = getTheme(themeId).id;
  useEffect(() => {
    document.documentElement.dataset.fillwordTheme = resolvedId;
    return () => { delete document.documentElement.dataset.fillwordTheme; };
  }, [resolvedId]);

  const value = useMemo(() => ({
    theme: themes[resolvedId],
    themeId: resolvedId,
    isDark: isDarkTheme(resolvedId),
  }), [resolvedId]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * Хук для получения текущей темы
 */
// Keep the established provider/hook entry point; this module may fully reload in dev.
// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    // Fallback на дефолтную тему если контекст не найден
    return {
      theme: themes.light,
      themeId: 'light',
      isDark: false,
    };
  }
  return context;
};

/**
 * Хук для получения только конфига темы
 */
// eslint-disable-next-line react-refresh/only-export-components -- Same public theme entry point.
export const useThemeConfig = (): ThemeConfig => {
  return useTheme().theme;
};
