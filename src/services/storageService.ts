import AsyncStorage from "@react-native-async-storage/async-storage";

export interface ReadingPosition {
  act: number;
  scene: number;
}

const READING_POSITION_PREFIX = "reading_position_";

export const saveReadingPosition = async (
  playKey: string,
  position: ReadingPosition,
): Promise<void> => {
  try {
    const key = `${READING_POSITION_PREFIX}${playKey}`;
    console.log("💾 [storageService] Saving reading position:", key, position);
    await AsyncStorage.setItem(key, JSON.stringify(position));
  } catch (error) {
    console.error("💾 [storageService] Error saving reading position:", error);
  }
};

export const getReadingPosition = async (
  playKey: string,
): Promise<ReadingPosition | null> => {
  try {
    const key = `${READING_POSITION_PREFIX}${playKey}`;
    console.log("💾 [storageService] Getting reading position for:", key);
    const value = await AsyncStorage.getItem(key);
    if (value) {
      const position = JSON.parse(value);
      console.log("💾 [storageService] Found saved position:", position);
      return position;
    }
    console.log("💾 [storageService] No saved position found");
    return null;
  } catch (error) {
    console.error("💾 [storageService] Error loading reading position:", error);
    return null;
  }
};

export const clearReadingPosition = async (playKey: string): Promise<void> => {
  try {
    const key = `${READING_POSITION_PREFIX}${playKey}`;
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error("Error clearing reading position:", error);
  }
};

export const clearAllStoredData = async (): Promise<void> => {
  try {
    await AsyncStorage.clear();
    console.log("All stored data cleared successfully");
  } catch (error) {
    console.error("Error clearing all stored data:", error);
  }
};

export interface NavigationHistory {
  screen: string;
  params: any;
  timestamp: number;
}

const NAVIGATION_HISTORY_KEY = "navigation_history";

export const saveNavigationHistory = async (
  history: NavigationHistory,
): Promise<void> => {
  try {
    console.log("💾 [storageService] Saving navigation history:", history);
    await AsyncStorage.setItem(NAVIGATION_HISTORY_KEY, JSON.stringify(history));
  } catch (error) {
    console.error(
      "💾 [storageService] Error saving navigation history:",
      error,
    );
  }
};

export const getNavigationHistory =
  async (): Promise<NavigationHistory | null> => {
    try {
      console.log("💾 [storageService] Getting navigation history");
      const value = await AsyncStorage.getItem(NAVIGATION_HISTORY_KEY);
      if (value) {
        const history = JSON.parse(value);
        console.log("💾 [storageService] Found navigation history:", history);
        return history;
      }
      console.log("💾 [storageService] No navigation history found");
      return null;
    } catch (error) {
      console.error(
        "💾 [storageService] Error loading navigation history:",
        error,
      );
      return null;
    }
  };

export const clearNavigationHistory = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(NAVIGATION_HISTORY_KEY);
    console.log("💾 [storageService] Navigation history cleared");
  } catch (error) {
    console.error(
      "💾 [storageService] Error clearing navigation history:",
      error,
    );
  }
};
