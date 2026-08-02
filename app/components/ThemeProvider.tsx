"use client";

import {
  createContext,
  useContext,
  useMemo,
} from "react";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { useThemePreference } from "@/app/components/useAppData";
import { GlobalStyles } from "@/styles/GlobalStyles";
import { themes, type AppTheme, type ThemeMode } from "@/styles/theme";

interface ThemeContextValue {
  mode: ThemeMode;
  theme: AppTheme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { mode, toggle } = useThemePreference();
  const theme = themes[mode];

  const value = useMemo(
    () => ({ mode, theme, toggleTheme: toggle }),
    [mode, theme, toggle]
  );

  return (
    <ThemeContext.Provider value={value}>
      <StyledThemeProvider theme={theme}>
        <GlobalStyles />
        {children}
      </StyledThemeProvider>
    </ThemeContext.Provider>
  );
}

export function useThemeMode(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useThemeMode must be used within ThemeProvider");
  }
  return ctx;
}
