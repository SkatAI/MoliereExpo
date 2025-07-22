import React, { useEffect, useState } from "react";
import {
  View,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { Text, Surface } from "react-native-paper";
import { getCharacterImageSource } from "../assets/characterImageMap";
import { Character, Verse } from "../types";
import { getCharactersBySlugs } from "../services/playService";

interface CharacterAvatarsProps {
  playKey: string;
  verses: Verse[];
  onCharacterPress?: (character: Character) => void;
}

const CharacterAvatars: React.FC<CharacterAvatarsProps> = ({
  playKey,
  verses,
  onCharacterPress,
}) => {
  const getUniqueCharacterSlugs = () => {
    return Array.from(
      new Set(verses.map((verse) => verse.char_slug).filter(Boolean)),
    );
  };

  const [characters, setCharacters] = useState<Character[]>([]);
  const uniqueCharacterSlugs = getUniqueCharacterSlugs();

  useEffect(() => {
    const fetchCharacters = async () => {
      const result = await getCharactersBySlugs(uniqueCharacterSlugs);
      setCharacters(result);
    };

    fetchCharacters();
  }, [uniqueCharacterSlugs]);

  if (characters.length === 0) {
    return null;
  }

  const renderItem = ({ item }: { item: Character }) => {
    const imageSource = getCharacterImageSource(item.slug);
    return (
      <TouchableOpacity
        onPress={() => onCharacterPress?.(item)}
        activeOpacity={0.7}
        style={styles.touchable}
      >
        <Surface style={styles.surface} elevation={0}>
          {imageSource && (
            <Image
              source={imageSource}
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                marginRight: 12,
              }}
            />
          )}
          <View style={{ flex: 1 }}>
            <Text variant="titleMedium">{item.name}</Text>
            <Text variant="bodySmall">{item.bio}</Text>
          </View>
        </Surface>
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={characters}
      renderItem={renderItem}
      keyExtractor={(item) => item.id?.toString() || item.slug}
      numColumns={2}
      scrollEnabled={false}
      columnWrapperStyle={styles.row}
      contentContainerStyle={{ paddingVertical: 8 }}
    />
  );
};

const styles = StyleSheet.create({
  row: {
    justifyContent: "space-between",
  },
  touchable: {
    width: "48%",
    marginBottom: 12,
  },
  surface: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderRadius: 8,
  },
});

export default CharacterAvatars;
