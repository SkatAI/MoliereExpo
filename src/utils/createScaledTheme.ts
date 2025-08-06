import { MD3LightTheme, MD3DarkTheme, MD3Theme } from "react-native-paper";
import { getFontFamily } from "./fontConfig";

type FontSize = "medium" | "large";

interface CustomColors {
  sunIcon: string;
  moonIcon: string;
}

interface ExtendedMD3Theme extends MD3Theme {
  colors: MD3Theme["colors"] & CustomColors;
}

export function createScaledTheme(
  isDark: boolean,
  fontSize: FontSize,
  isDyslexicFont: boolean = false,
  isHighContrast: boolean = false,
): ExtendedMD3Theme {
  const baseTheme = isDark ? MD3DarkTheme : MD3LightTheme;
  const fontScale = fontSize === "large" ? 1.25 : 1.0;

  // Get font families based on dyslexic font setting
  const regularFont = getFontFamily(isDyslexicFont, "regular");

  // Create scaled font configuration
  const fontConfig = {
    ...baseTheme.fonts,
    displayLarge: {
      ...baseTheme.fonts.displayLarge,
      fontFamily: regularFont,
      fontSize: Math.round(baseTheme.fonts.displayLarge.fontSize * fontScale),
      lineHeight: Math.round(
        baseTheme.fonts.displayLarge.lineHeight * fontScale,
      ),
    },
    displayMedium: {
      ...baseTheme.fonts.displayMedium,
      fontFamily: regularFont,
      fontSize: Math.round(baseTheme.fonts.displayMedium.fontSize * fontScale),
      lineHeight: Math.round(
        baseTheme.fonts.displayMedium.lineHeight * fontScale,
      ),
    },
    displaySmall: {
      ...baseTheme.fonts.displaySmall,
      fontFamily: regularFont,
      fontSize: Math.round(baseTheme.fonts.displaySmall.fontSize * fontScale),
      lineHeight: Math.round(
        baseTheme.fonts.displaySmall.lineHeight * fontScale,
      ),
    },
    headlineLarge: {
      ...baseTheme.fonts.headlineLarge,
      fontFamily: regularFont,
      fontSize: Math.round(baseTheme.fonts.headlineLarge.fontSize * fontScale),
      lineHeight: Math.round(
        baseTheme.fonts.headlineLarge.lineHeight * fontScale,
      ),
    },
    headlineMedium: {
      ...baseTheme.fonts.headlineMedium,
      fontFamily: regularFont,
      fontSize: Math.round(baseTheme.fonts.headlineMedium.fontSize * fontScale),
      lineHeight: Math.round(
        baseTheme.fonts.headlineMedium.lineHeight * fontScale,
      ),
    },
    headlineSmall: {
      ...baseTheme.fonts.headlineSmall,
      fontFamily: regularFont,
      fontSize: Math.round(baseTheme.fonts.headlineSmall.fontSize * fontScale),
      lineHeight: Math.round(
        baseTheme.fonts.headlineSmall.lineHeight * fontScale,
      ),
    },
    titleLarge: {
      ...baseTheme.fonts.titleLarge,
      fontFamily: regularFont,
      fontSize: Math.round(baseTheme.fonts.titleLarge.fontSize * fontScale),
      lineHeight: Math.round(baseTheme.fonts.titleLarge.lineHeight * fontScale),
    },
    titleMedium: {
      ...baseTheme.fonts.titleMedium,
      fontFamily: regularFont,
      fontSize: Math.round(baseTheme.fonts.titleMedium.fontSize * fontScale),
      lineHeight: Math.round(
        baseTheme.fonts.titleMedium.lineHeight * fontScale,
      ),
    },
    titleSmall: {
      ...baseTheme.fonts.titleSmall,
      fontFamily: regularFont,
      fontSize: Math.round(baseTheme.fonts.titleSmall.fontSize * fontScale),
      lineHeight: Math.round(baseTheme.fonts.titleSmall.lineHeight * fontScale),
    },
    bodyLarge: {
      ...baseTheme.fonts.bodyLarge,
      fontFamily: regularFont,
      fontSize: Math.round(baseTheme.fonts.bodyLarge.fontSize * fontScale),
      lineHeight: Math.round(baseTheme.fonts.bodyLarge.lineHeight * fontScale),
    },
    bodyMedium: {
      ...baseTheme.fonts.bodyMedium,
      fontFamily: regularFont,
      fontSize: Math.round(baseTheme.fonts.bodyMedium.fontSize * fontScale),
      lineHeight: Math.round(baseTheme.fonts.bodyMedium.lineHeight * fontScale),
    },
    bodySmall: {
      ...baseTheme.fonts.bodySmall,
      fontFamily: regularFont,
      fontSize: Math.round(baseTheme.fonts.bodySmall.fontSize * fontScale),
      lineHeight: Math.round(baseTheme.fonts.bodySmall.lineHeight * fontScale),
    },
    labelLarge: {
      ...baseTheme.fonts.labelLarge,
      fontFamily: regularFont,
      fontSize: Math.round(baseTheme.fonts.labelLarge.fontSize * fontScale),
      lineHeight: Math.round(baseTheme.fonts.labelLarge.lineHeight * fontScale),
    },
    labelMedium: {
      ...baseTheme.fonts.labelMedium,
      fontFamily: regularFont,
      fontSize: Math.round(baseTheme.fonts.labelMedium.fontSize * fontScale),
      lineHeight: Math.round(
        baseTheme.fonts.labelMedium.lineHeight * fontScale,
      ),
    },
    labelSmall: {
      ...baseTheme.fonts.labelSmall,
      fontFamily: regularFont,
      fontSize: Math.round(baseTheme.fonts.labelSmall.fontSize * fontScale),
      lineHeight: Math.round(baseTheme.fonts.labelSmall.lineHeight * fontScale),
    },
  };

  // High contrast color overrides
  const highContrastColors = isHighContrast
    ? {
        // Ensure maximum contrast for text
        onSurface: isDark ? "#FFFFFF" : "#000000",
        onSurfaceVariant: isDark ? "#FFFFFF" : "#000000",
        onBackground: isDark ? "#FFFFFF" : "#000000",
        onPrimary: isDark ? "#000000" : "#FFFFFF",
        onSecondary: isDark ? "#000000" : "#FFFFFF",
        onTertiary: isDark ? "#000000" : "#FFFFFF",

        // High contrast backgrounds
        surface: isDark ? "#000000" : "#FFFFFF",
        background: isDark ? "#000000" : "#FFFFFF",
        surfaceVariant: isDark ? "#1A1A1A" : "#F5F5F5",

        // High contrast primary colors
        primary: isDark ? "#FFFFFF" : "#000000",
        primaryContainer: isDark ? "#333333" : "#E0E0E0",
        onPrimaryContainer: isDark ? "#FFFFFF" : "#000000",

        // High contrast borders and outlines
        outline: isDark ? "#FFFFFF" : "#000000",
        outlineVariant: isDark ? "#CCCCCC" : "#333333",
      }
    : {};

  return {
    ...baseTheme,
    fonts: fontConfig,
    colors: {
      ...baseTheme.colors,
      ...highContrastColors,
      // Custom colors for theme toggle icons
      sunIcon: isHighContrast ? (isDark ? "#FFFFFF" : "#000000") : "#FFA000",
      moonIcon: isHighContrast ? (isDark ? "#FFFFFF" : "#000000") : "#1976D2",
    },
  };
}
