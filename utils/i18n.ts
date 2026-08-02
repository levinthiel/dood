export type Locale = "en" | "de" | "fr";

export const LOCALES: Locale[] = ["en", "de", "fr"];

export const localeTags: Record<Locale, string> = {
  en: "en-US",
  de: "de-DE",
  fr: "fr-FR",
};

type Messages = {
  daysOfGrowth: string;
  switchToDark: string;
  switchToLight: string;
  darkMode: string;
  lightMode: string;
  createTodaySketch: string;
  sketchGrid: string;
  today: string;
  viewSketch: string;
  sketchAlt: string;
  sketchFrom: string;
  resetConfirm: string;
  resetAll: string;
  undo: string;
  undoAria: string;
  goHome: string;
  save: string;
  saving: string;
  saveAria: string;
  drawingCanvas: string;
  notesOptional: string;
  notesPlaceholder: string;
  exportError: string;
  saveError: string;
  sketch: string;
  loadingSketch: string;
  downloadPng: string;
  back: string;
};

const en: Messages = {
  daysOfGrowth: "{count}/{total} days of Doods",
  switchToDark: "Switch to dark mode",
  switchToLight: "Switch to light mode",
  darkMode: "Dark mode",
  lightMode: "Light mode",
  createTodaySketch: "Create today's sketch",
  sketchGrid: "365-day sketch grid",
  today: "Today",
  viewSketch: "View sketch for {date}",
  sketchAlt: "Sketch for {date}",
  sketchFrom: "Sketch from {date}",
  resetConfirm:
    "Reset all sketches? This clears every doodle and restarts the 365-day grid from today. This cannot be undone.",
  resetAll: "Reset All Sketches",
  undo: "Undo",
  undoAria: "Undo last stroke",
  goHome: "Back to home",
  save: "Save",
  saving: "Saving…",
  saveAria: "Save sketch",
  drawingCanvas: "Drawing canvas",
  notesOptional: "Notes (optional)",
  notesPlaceholder: "How are you feeling?",
  exportError: "Could not export sketch.",
  saveError: "Failed to save sketch.",
  sketch: "Sketch",
  loadingSketch: "Loading sketch…",
  downloadPng: "Download PNG",
  back: "Back",
};

const de: Messages = {
  daysOfGrowth: "{count}/{total} Tage der Doods",
  switchToDark: "Zum Dunkelmodus wechseln",
  switchToLight: "Zum Hellmodus wechseln",
  darkMode: "Dunkelmodus",
  lightMode: "Hellmodus",
  createTodaySketch: "Heutige Skizze erstellen",
  sketchGrid: "365-Tage-Skizzenraster",
  today: "Heute",
  viewSketch: "Skizze für {date} ansehen",
  sketchAlt: "Skizze für {date}",
  sketchFrom: "Skizze vom {date}",
  resetConfirm:
    "Alle Skizzen zurücksetzen? Dadurch werden alle Doodles gelöscht und das 365-Tage-Raster startet heute neu. Dies kann nicht rückgängig gemacht werden.",
  resetAll: "Alle Skizzen zurücksetzen",
  undo: "Rückgängig",
  undoAria: "Letzten Strich rückgängig machen",
  goHome: "Zur Startseite",
  save: "Speichern",
  saving: "Speichern…",
  saveAria: "Skizze speichern",
  drawingCanvas: "Zeichenfläche",
  notesOptional: "Notizen (optional)",
  notesPlaceholder: "Wie geht es dir?",
  exportError: "Skizze konnte nicht exportiert werden.",
  saveError: "Skizze konnte nicht gespeichert werden.",
  sketch: "Skizze",
  loadingSketch: "Skizze wird geladen…",
  downloadPng: "PNG herunterladen",
  back: "Zurück",
};

const fr: Messages = {
  daysOfGrowth: "{count}/{total} jours de Doods",
  switchToDark: "Passer en mode sombre",
  switchToLight: "Passer en mode clair",
  darkMode: "Mode sombre",
  lightMode: "Mode clair",
  createTodaySketch: "Créer le croquis du jour",
  sketchGrid: "Grille de croquis sur 365 jours",
  today: "Aujourd'hui",
  viewSketch: "Voir le croquis du {date}",
  sketchAlt: "Croquis du {date}",
  sketchFrom: "Croquis du {date}",
  resetConfirm:
    "Réinitialiser tous les croquis ? Cela efface tous les doodles et redémarre la grille de 365 jours à partir d'aujourd'hui. Cette action est irréversible.",
  resetAll: "Réinitialiser tous les croquis",
  undo: "Annuler",
  undoAria: "Annuler le dernier trait",
  goHome: "Retour à l'accueil",
  save: "Enregistrer",
  saving: "Enregistrement…",
  saveAria: "Enregistrer le croquis",
  drawingCanvas: "Zone de dessin",
  notesOptional: "Notes (facultatif)",
  notesPlaceholder: "Comment te sens-tu ?",
  exportError: "Impossible d'exporter le croquis.",
  saveError: "Échec de l'enregistrement du croquis.",
  sketch: "Croquis",
  loadingSketch: "Chargement du croquis…",
  downloadPng: "Télécharger PNG",
  back: "Retour",
};

export type MessageKey = keyof Messages;

const dictionaries: Record<Locale, Messages> = { en, de, fr };

export function detectLocale(
  languages: readonly string[] | undefined = undefined
): Locale {
  const list =
    languages ??
    (typeof navigator !== "undefined"
      ? [...(navigator.languages ?? []), navigator.language]
      : []);

  for (const raw of list) {
    if (!raw) continue;
    const code = raw.split("-")[0]?.toLowerCase();
    if (code === "de" || code === "fr" || code === "en") {
      return code;
    }
  }
  return "en";
}

export function t(
  locale: Locale,
  key: MessageKey,
  vars?: Record<string, string | number>
): string {
  let text = dictionaries[locale][key] ?? dictionaries.en[key];
  if (!vars) return text;
  for (const [name, value] of Object.entries(vars)) {
    text = text.replaceAll(`{${name}}`, String(value));
  }
  return text;
}
