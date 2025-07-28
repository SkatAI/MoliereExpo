import { MD3LightTheme, MD3DarkTheme, MD3Theme } from "react-native-paper";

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
): ExtendedMD3Theme {
  const baseTheme = isDark ? MD3DarkTheme : MD3LightTheme;
  const fontScale = fontSize === "large" ? 1.25 : 1.0;

  // Create scaled font configuration
  const fontConfig = {
    ...baseTheme.fonts,
    displayLarge: {
      ...baseTheme.fonts.displayLarge,
      fontSize: Math.round(baseTheme.fonts.displayLarge.fontSize * fontScale),
      lineHeight: Math.round(
        baseTheme.fonts.displayLarge.lineHeight * fontScale,
      ),
    },
    displayMedium: {
      ...baseTheme.fonts.displayMedium,
      fontSize: Math.round(baseTheme.fonts.displayMedium.fontSize * fontScale),
      lineHeight: Math.round(
        baseTheme.fonts.displayMedium.lineHeight * fontScale,
      ),
    },
    displaySmall: {
      ...baseTheme.fonts.displaySmall,
      fontSize: Math.round(baseTheme.fonts.displaySmall.fontSize * fontScale),
      lineHeight: Math.round(
        baseTheme.fonts.displaySmall.lineHeight * fontScale,
      ),
    },
    headlineLarge: {
      ...baseTheme.fonts.headlineLarge,
      fontSize: Math.round(baseTheme.fonts.headlineLarge.fontSize * fontScale),
      lineHeight: Math.round(
        baseTheme.fonts.headlineLarge.lineHeight * fontScale,
      ),
    },
    headlineMedium: {
      ...baseTheme.fonts.headlineMedium,
      fontSize: Math.round(baseTheme.fonts.headlineMedium.fontSize * fontScale),
      lineHeight: Math.round(
        baseTheme.fonts.headlineMedium.lineHeight * fontScale,
      ),
    },
    headlineSmall: {
      ...baseTheme.fonts.headlineSmall,
      fontSize: Math.round(baseTheme.fonts.headlineSmall.fontSize * fontScale),
      lineHeight: Math.round(
        baseTheme.fonts.headlineSmall.lineHeight * fontScale,
      ),
    },
    titleLarge: {
      ...baseTheme.fonts.titleLarge,
      fontSize: Math.round(baseTheme.fonts.titleLarge.fontSize * fontScale),
      lineHeight: Math.round(baseTheme.fonts.titleLarge.lineHeight * fontScale),
    },
    titleMedium: {
      ...baseTheme.fonts.titleMedium,
      fontSize: Math.round(baseTheme.fonts.titleMedium.fontSize * fontScale),
      lineHeight: Math.round(
        baseTheme.fonts.titleMedium.lineHeight * fontScale,
      ),
    },
    titleSmall: {
      ...baseTheme.fonts.titleSmall,
      fontSize: Math.round(baseTheme.fonts.titleSmall.fontSize * fontScale),
      lineHeight: Math.round(baseTheme.fonts.titleSmall.lineHeight * fontScale),
    },
    bodyLarge: {
      ...baseTheme.fonts.bodyLarge,
      fontSize: Math.round(baseTheme.fonts.bodyLarge.fontSize * fontScale),
      lineHeight: Math.round(baseTheme.fonts.bodyLarge.lineHeight * fontScale),
    },
    bodyMedium: {
      ...baseTheme.fonts.bodyMedium,
      fontSize: Math.round(baseTheme.fonts.bodyMedium.fontSize * fontScale),
      lineHeight: Math.round(baseTheme.fonts.bodyMedium.lineHeight * fontScale),
    },
    bodySmall: {
      ...baseTheme.fonts.bodySmall,
      fontSize: Math.round(baseTheme.fonts.bodySmall.fontSize * fontScale),
      lineHeight: Math.round(baseTheme.fonts.bodySmall.lineHeight * fontScale),
    },
    labelLarge: {
      ...baseTheme.fonts.labelLarge,
      fontSize: Math.round(baseTheme.fonts.labelLarge.fontSize * fontScale),
      lineHeight: Math.round(baseTheme.fonts.labelLarge.lineHeight * fontScale),
    },
    labelMedium: {
      ...baseTheme.fonts.labelMedium,
      fontSize: Math.round(baseTheme.fonts.labelMedium.fontSize * fontScale),
      lineHeight: Math.round(
        baseTheme.fonts.labelMedium.lineHeight * fontScale,
      ),
    },
    labelSmall: {
      ...baseTheme.fonts.labelSmall,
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
