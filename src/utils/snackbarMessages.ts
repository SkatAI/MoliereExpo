/**
 * Centralized snackbar messages for consistent user feedback
 * All messages in French for the target market
 */
export const SNACKBAR_MESSAGES = {
  // Text display modes
  TEXT_MODE_BOTH: "Vous êtes en mode texte moderne et original",
  TEXT_MODE_MODERN: "Vous êtes en mode texte moderne uniquement",
  TEXT_MODE_ORIGINAL: "Vous êtes en mode texte original uniquement",

  // Original text expansion
  EXPAND_ALL_ORIGINAL: "Vous avez développé les répliques originales",
  COLLAPSE_ALL_ORIGINAL: "Vous avez réduit les répliques originales",

  // Theme settings
  THEME_LIGHT: "Vous êtes en mode clair",
  THEME_DARK: "Vous êtes en mode sombre",

  // Font size settings
  FONT_SIZE_MEDIUM: "Vous êtes en mode taille de police moyenne",
  FONT_SIZE_LARGE: "Vous êtes en mode taille de police grande",

  // Contrast settings
  CONTRAST_NORMAL: "Vous êtes en mode contraste normal",
  CONTRAST_HIGH: "Vous êtes en mode contraste élevé",

  // Dyslexic font settings
  DYSLEXIC_FONT_OFF: "Vous êtes en mode police standard",
  DYSLEXIC_FONT_ON: "Vous êtes en mode police dyslexique",
} as const;

export type SnackbarMessageKey = keyof typeof SNACKBAR_MESSAGES;
