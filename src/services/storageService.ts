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
    console.error("Error saving reading position:", error);
  }
};

export const getReadingPosition = async (
  playKey: string,
): Promise<ReadingPosition | null> => {
  try {
    const key = `${READING_POSITION_PREFIX}${playKey}`;
    const value = await AsyncStorage.getItem(key);
    if (value) {
      return JSON.parse(value);
    }
    return null;
  } catch (error) {
    console.error("Error loading reading position:", error);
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
