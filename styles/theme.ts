export type ThemeMode = "light" | "dark";

export interface AppTheme {
  mode: ThemeMode;
  background: string;
  ink: string;
  muted: string;
  surface: string;
  emptyDot: string;
  todayMarker: string;
  danger: string;
  fontTitle: string;
  fontBody: string;
  maxWidth: string;
}

export const lightTheme: AppTheme = {
  mode: "light",
  background: "#F5F5F0",
  ink: "#1E3A8A",
  muted: "rgba(30, 58, 138, 0.55)",
  surface: "rgba(30, 58, 138, 0.06)",
  emptyDot: "rgba(30, 58, 138, 0.22)",
  todayMarker: "#1E3A8A",
  danger: "#B91C1C",
  fontTitle: "var(--font-chewy), 'Chewy', system-ui, sans-serif",
  fontBody: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  maxWidth: "768px",
};

export const darkTheme: AppTheme = {
  mode: "dark",
  background: "#1E293B",
  ink: "#FDBA74",
  muted: "rgba(253, 186, 116, 0.55)",
  surface: "rgba(253, 186, 116, 0.08)",
  emptyDot: "rgba(253, 186, 116, 0.28)",
  todayMarker: "#FDBA74",
  danger: "#F87171",
  fontTitle: "var(--font-chewy), 'Chewy', system-ui, sans-serif",
  fontBody: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  maxWidth: "768px",
};

export const themes: Record<ThemeMode, AppTheme> = {
  light: lightTheme,
  dark: darkTheme,
};
