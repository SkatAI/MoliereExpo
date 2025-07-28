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
): ExtendedMD3Theme {
  const baseTheme = isDark ? MD3DarkTheme : MD3LightTheme;
  const fontScale = fontSize === "large" ? 1.25 : 1.0;

  // Get font families based on dyslexic font setting
  const regularFont = getFontFamily(isDyslexicFont, "regular");
  const italicFont = getFontFamily(isDyslexicFont, "italic");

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
      fontFamily: italicFont,
      fontSize: Math.round(baseTheme.fonts.bodyLarge.fontSize * fontScale),
      lineHeight: Math.round(baseTheme.fonts.bodyLarge.lineHeight * fontScale),
    },
    bodyMedium: {
      ...baseTheme.fonts.bodyMedium,
      fontFamily: italicFont,
      fontSize: Math.round(baseTheme.fonts.bodyMedium.fontSize * fontScale),
      lineHeight: Math.round(baseTheme.fonts.bodyMedium.lineHeight * fontScale),
    },
    bodySmall: {
      ...baseTheme.fonts.bodySmall,
      fontFamily: italicFont,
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

  return {
    ...baseTheme,
    fonts: fontConfig,
    colors: {
      ...baseTheme.colors,
      // Custom colors for theme toggle icons
      sunIcon: "#FFA000",
      moonIcon: "#1976D2",
    },
  };
}
