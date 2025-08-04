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
    const value = await AsyncStorage.getItem(key);
    if (value) {
      const position = JSON.parse(value);
      return position;
    }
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
      const value = await AsyncStorage.getItem(NAVIGATION_HISTORY_KEY);
      if (value) {
        const history = JSON.parse(value);
        return history;
      }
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
  } catch (error) {
    console.error(
      "💾 [storageService] Error clearing navigation history:",
      error,
    );
  }
};
