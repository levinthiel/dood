export const GRID_DAYS = 365;
export const GRID_COLUMNS = 10;

/** Format a Date as YYYY-MM-DD in local time. */
export function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Parse YYYY-MM-DD as a local-midnight Date. */
export function parseDateKey(dateKey: string): Date {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function getTodayKey(): string {
  return toDateKey(new Date());
}

/** Add days to a YYYY-MM-DD key and return a new key. */
export function addDaysToKey(dateKey: string, days: number): string {
  const date = parseDateKey(dateKey);
  date.setDate(date.getDate() + days);
  return toDateKey(date);
}

/** Difference in whole calendar days: laterKey - earlierKey. */
export function daysBetween(earlierKey: string, laterKey: string): number {
  const earlier = parseDateKey(earlierKey);
  const later = parseDateKey(laterKey);
  const ms = later.getTime() - earlier.getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

/**
 * Grid start date: stored startDate, or today if unset.
 */
export function resolveGridStart(startDate: string | null): string {
  return startDate ?? getTodayKey();
}

/**
 * Build 365 consecutive date keys starting from gridStart.
 */
export function buildGridDates(gridStart: string): string[] {
  return Array.from({ length: GRID_DAYS }, (_, index) =>
    addDaysToKey(gridStart, index)
  );
}

/**
 * Whether today's date falls inside the 365-day grid window.
 */
export function isTodayInGrid(gridStart: string, todayKey = getTodayKey()): boolean {
  const offset = daysBetween(gridStart, todayKey);
  return offset >= 0 && offset < GRID_DAYS;
}

/**
 * Title style used on create / detail: "Wednesday, 12:31"
 */
export function formatSketchTitle(
  timestamp: number,
  locale?: string
): string {
  const date = new Date(timestamp);
  const weekday = date.toLocaleDateString(locale, { weekday: "long" });
  const time = date.toLocaleTimeString(locale, {
    hour: "numeric",
    minute: "2-digit",
    hour12: false,
  });
  return `${weekday}, ${time}`;
}

/**
 * Longer readable date for detail context: "Wednesday, July 31, 2026"
 */
export function formatLongDate(dateKey: string, locale?: string): string {
  return parseDateKey(dateKey).toLocaleDateString(locale, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function downloadFilename(dateKey: string): string {
  return `Dood-${dateKey}.png`;
}
