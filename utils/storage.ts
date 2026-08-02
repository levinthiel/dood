import type { ThemeMode } from "@/styles/theme";
import { getTodayKey } from "@/utils/dateUtils";

export const STORAGE_KEY = "dood-app-data";

export interface Sketch {
  dataUrl: string;
  notes: string;
  timestamp: number;
}

export interface AppData {
  sketches: Record<string, Sketch>;
  theme: ThemeMode;
  startDate: string | null;
}

const DEFAULT_DATA: AppData = {
  sketches: {},
  theme: "light",
  startDate: null,
};

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function loadAppData(): AppData {
  if (!isBrowser()) return { ...DEFAULT_DATA, sketches: {} };

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_DATA, sketches: {} };

    const parsed = JSON.parse(raw) as Partial<AppData>;
    return {
      sketches: parsed.sketches ?? {},
      theme: parsed.theme === "dark" ? "dark" : "light",
      startDate: typeof parsed.startDate === "string" ? parsed.startDate : null,
    };
  } catch {
    return { ...DEFAULT_DATA, sketches: {} };
  }
}

export function saveAppData(data: AppData): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  window.dispatchEvent(new Event("dood-storage"));
}

export function getTheme(): ThemeMode {
  return loadAppData().theme;
}

export function setTheme(theme: ThemeMode): void {
  const data = loadAppData();
  data.theme = theme;
  saveAppData(data);
}

export function getStartDate(): string | null {
  return loadAppData().startDate;
}

export function getSketches(): Record<string, Sketch> {
  return loadAppData().sketches;
}

export function getSketch(dateKey: string): Sketch | null {
  return loadAppData().sketches[dateKey] ?? null;
}

export function getSketchCount(): number {
  return Object.keys(loadAppData().sketches).length;
}

/**
 * Save a sketch for a date key.
 * On first save (no startDate), sets startDate to the sketch's date.
 */
export function saveSketch(
  dateKey: string,
  payload: { dataUrl: string; notes: string; timestamp?: number }
): AppData {
  const data = loadAppData();

  if (data.sketches[dateKey]) {
    throw new Error("A sketch already exists for this date.");
  }

  data.sketches[dateKey] = {
    dataUrl: payload.dataUrl,
    notes: payload.notes,
    timestamp: payload.timestamp ?? Date.now(),
  };

  if (!data.startDate) {
    data.startDate = dateKey;
  }

  saveAppData(data);
  return data;
}

/**
 * Clear all sketches and startDate; keep theme preference.
 */
export function resetAllSketches(): AppData {
  const data = loadAppData();
  data.sketches = {};
  data.startDate = null;
  saveAppData(data);
  return data;
}

export function hasSketchForToday(todayKey = getTodayKey()): boolean {
  return Boolean(loadAppData().sketches[todayKey]);
}
