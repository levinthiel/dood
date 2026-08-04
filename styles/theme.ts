export interface AppTheme {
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

export const theme: AppTheme = {
  background: "#E0DEE2",
  ink: "#1E3A8A",
  muted: "rgba(30, 58, 138, 0.55)",
  surface: "rgba(30, 58, 138, 0.03)",
  emptyDot: "rgba(30, 58, 138, 0.22)",
  todayMarker: "#1E3A8A",
  danger: "#B91C1C",
  fontTitle: "var(--font-chewy), 'Chewy', system-ui, sans-serif",
  fontBody: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  maxWidth: "768px",
};
