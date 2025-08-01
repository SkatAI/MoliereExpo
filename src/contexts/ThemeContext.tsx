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
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  setFontSize: (size: FontSize) => void;
  toggleFontSize: () => void;
  setDyslexicFont: (enabled: boolean) => void;
  toggleDyslexicFont: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = "app_theme_mode";
const FONT_SIZE_STORAGE_KEY = "app_font_size";
const DYSLEXIC_FONT_STORAGE_KEY = "app_dyslexic_font";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  console.log("🎨 [ThemeProvider] Component rendered");
  const [themeMode, setThemeModeState] = useState<ThemeMode>("system");
  const [fontSize, setFontSizeState] = useState<FontSize>("medium");
  const [isDyslexicFont, setDyslexicFontState] = useState<boolean>(false);
  const systemColorScheme = useColorScheme();

  const isDark =
    themeMode === "system"
      ? systemColorScheme === "dark"
      : themeMode === "dark";

  console.log("🎨 [ThemeProvider] State:", {
    themeMode,
    fontSize,
    isDyslexicFont,
    isDark,
    systemColorScheme,
  });

  useEffect(() => {
    console.log(
      "🎨 [ThemeProvider] useEffect - loadSettingsFromStorage triggered",
    );
    loadSettingsFromStorage();
  }, []);

  const loadSettingsFromStorage = async () => {
    console.log("🎨 [ThemeProvider] loadSettingsFromStorage started");
    try {
      const [savedTheme, savedFontSize, savedDyslexicFont] = await Promise.all([
        AsyncStorage.getItem(THEME_STORAGE_KEY),
        AsyncStorage.getItem(FONT_SIZE_STORAGE_KEY),
        AsyncStorage.getItem(DYSLEXIC_FONT_STORAGE_KEY),
      ]);

      console.log("🎨 [ThemeProvider] Loaded settings:", {
        savedTheme,
        savedFontSize,
        savedDyslexicFont,
      });

      if (savedTheme && ["system", "light", "dark"].includes(savedTheme)) {
        console.log("🎨 [ThemeProvider] Setting theme to:", savedTheme);
        setThemeModeState(savedTheme as ThemeMode);
      }

      if (savedFontSize && ["medium", "large"].includes(savedFontSize)) {
        console.log("🎨 [ThemeProvider] Setting font size to:", savedFontSize);
        setFontSizeState(savedFontSize as FontSize);
      }

      if (savedDyslexicFont !== null) {
        console.log(
          "🎨 [ThemeProvider] Setting dyslexic font to:",
          savedDyslexicFont,
        );
        setDyslexicFontState(savedDyslexicFont === "true");
      }

      console.log("🎨 [ThemeProvider] loadSettingsFromStorage complete");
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

  return (
    <ThemeContext.Provider
      value={{
        themeMode,
        isDark,
        fontSize,
        isDyslexicFont,
        setThemeMode,
        toggleTheme,
        setFontSize,
        toggleFontSize,
        setDyslexicFont,
        toggleDyslexicFont,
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
