import React, { createContext, useContext, useState, useEffect } from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type ThemeMode = "system" | "light" | "dark";
type FontSize = "medium" | "large";

interface ThemeContextType {
  themeMode: ThemeMode;
  isDark: boolean;
  fontSize: FontSize;
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  setFontSize: (size: FontSize) => void;
  toggleFontSize: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = "app_theme_mode";
const FONT_SIZE_STORAGE_KEY = "app_font_size";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeMode, setThemeModeState] = useState<ThemeMode>("system");
  const [fontSize, setFontSizeState] = useState<FontSize>("medium");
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
      const [savedTheme, savedFontSize] = await Promise.all([
        AsyncStorage.getItem(THEME_STORAGE_KEY),
        AsyncStorage.getItem(FONT_SIZE_STORAGE_KEY),
      ]);

      if (savedTheme && ["system", "light", "dark"].includes(savedTheme)) {
        setThemeModeState(savedTheme as ThemeMode);
      }

      if (savedFontSize && ["medium", "large"].includes(savedFontSize)) {
        setFontSizeState(savedFontSize as FontSize);
      }
    } catch (error) {
      console.warn("Failed to load settings from storage:", error);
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

  return (
    <ThemeContext.Provider
      value={{
        themeMode,
        isDark,
        fontSize,
        setThemeMode,
        toggleTheme,
        setFontSize,
        toggleFontSize,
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
