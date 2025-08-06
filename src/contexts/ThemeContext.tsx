import React, { createContext, useContext, useState, useEffect } from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type ThemeMode = "system" | "light" | "dark";
type FontSize = "medium" | "large";

interface ThemeContextType {
  themeMode: ThemeMode;
  isDark: boolean;
  fontSize: FontSize;
  isDyslexicFont: boolean;
  isHighContrast: boolean;
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  setFontSize: (size: FontSize) => void;
  toggleFontSize: () => void;
  setDyslexicFont: (enabled: boolean) => void;
  toggleDyslexicFont: () => void;
  setHighContrast: (enabled: boolean) => void;
  toggleHighContrast: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = "app_theme_mode";
const FONT_SIZE_STORAGE_KEY = "app_font_size";
const DYSLEXIC_FONT_STORAGE_KEY = "app_dyslexic_font";
const HIGH_CONTRAST_STORAGE_KEY = "app_high_contrast";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeMode, setThemeModeState] = useState<ThemeMode>("system");
  const [fontSize, setFontSizeState] = useState<FontSize>("medium");
  const [isDyslexicFont, setDyslexicFontState] = useState<boolean>(false);
  const [isHighContrast, setHighContrastState] = useState<boolean>(false);
  const systemColorScheme = useColorScheme();

  const isDark =
    themeMode === "system"
      ? systemColorScheme === "dark"
      : themeMode === "dark";

  useEffect(() => {
    loadSettingsFromStorage();
  }, []);

  const loadSettingsFromStorage = async () => {
    try {
      const [savedTheme, savedFontSize, savedDyslexicFont, savedHighContrast] =
        await Promise.all([
          AsyncStorage.getItem(THEME_STORAGE_KEY),
          AsyncStorage.getItem(FONT_SIZE_STORAGE_KEY),
          AsyncStorage.getItem(DYSLEXIC_FONT_STORAGE_KEY),
          AsyncStorage.getItem(HIGH_CONTRAST_STORAGE_KEY),
        ]);

      if (savedTheme && ["system", "light", "dark"].includes(savedTheme)) {
        setThemeModeState(savedTheme as ThemeMode);
      }

      if (savedFontSize && ["medium", "large"].includes(savedFontSize)) {
        setFontSizeState(savedFontSize as FontSize);
      }

      if (savedDyslexicFont !== null) {
        setDyslexicFontState(savedDyslexicFont === "true");
      }

      if (savedHighContrast !== null) {
        setHighContrastState(savedHighContrast === "true");
      }
    } catch (error) {
      console.warn(
        "🎨 [ThemeProvider] Failed to load settings from storage:",
        error,
      );
    }
  };

  const setThemeMode = async (mode: ThemeMode) => {
    try {
      setThemeModeState(mode);
      await AsyncStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch (error) {
      console.warn("Failed to save theme to storage:", error);
    }
  };

  const toggleTheme = () => {
    const newMode = isDark ? "light" : "dark";
    setThemeMode(newMode);
  };

  const setFontSize = async (size: FontSize) => {
    try {
      setFontSizeState(size);
      await AsyncStorage.setItem(FONT_SIZE_STORAGE_KEY, size);
    } catch (error) {
      console.warn("Failed to save font size to storage:", error);
    }
  };

  const toggleFontSize = () => {
    const newSize = fontSize === "medium" ? "large" : "medium";
    setFontSize(newSize);
  };

  const setDyslexicFont = async (enabled: boolean) => {
    try {
      setDyslexicFontState(enabled);
      await AsyncStorage.setItem(DYSLEXIC_FONT_STORAGE_KEY, enabled.toString());
    } catch (error) {
      console.warn("Failed to save dyslexic font setting to storage:", error);
    }
  };

  const toggleDyslexicFont = () => {
    setDyslexicFont(!isDyslexicFont);
  };

  const setHighContrast = async (enabled: boolean) => {
    try {
      setHighContrastState(enabled);
      await AsyncStorage.setItem(HIGH_CONTRAST_STORAGE_KEY, enabled.toString());
    } catch (error) {
      console.warn("Failed to save high contrast setting to storage:", error);
    }
  };

  const toggleHighContrast = () => {
    setHighContrast(!isHighContrast);
  };

  return (
    <ThemeContext.Provider
      value={{
        themeMode,
        isDark,
        fontSize,
        isDyslexicFont,
        isHighContrast,
        setThemeMode,
        toggleTheme,
        setFontSize,
        toggleFontSize,
        setDyslexicFont,
        toggleDyslexicFont,
        setHighContrast,
        toggleHighContrast,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeMode() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useThemeMode must be used within a ThemeProvider");
  }
  return context;
}
