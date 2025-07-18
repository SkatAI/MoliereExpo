import React, { useEffect, useState } from "react";
import { View, Image, StyleSheet, FlatList } from "react-native";
import { Text, useTheme, Surface } from "react-native-paper";
import { getCharacterImageSource } from "../assets/characterImageMap";
import { Character, Verse } from "../types";
import { getDatabase } from "../services/database";

interface CharacterAvatarsProps {
  playKey: string;
  verses: Verse[];
}

const CharacterAvatars: React.FC<CharacterAvatarsProps> = ({
  playKey,
  verses,
}) => {
  const theme = useTheme();

  const getUniqueCharacterSlugs = () => {
    return Array.from(
      new Set(verses.map((verse) => verse.char_slug).filter(Boolean)),
    );
  };

  const [characters, setCharacters] = useState<Character[]>([]);
  const uniqueCharacterSlugs = getUniqueCharacterSlugs();

  useEffect(() => {
    const fetchCharacters = async () => {
      if (uniqueCharacterSlugs.length > 0) {
        try {
          const db = await getDatabase();
          const placeholders = uniqueCharacterSlugs.map(() => "?").join(",");
          const result = await db.getAllAsync<Character>(
            `SELECT * FROM characters WHERE slug IN (${placeholders});`,
            uniqueCharacterSlugs,
          );
          setCharacters(result);
        } catch (error) {
          console.error("Failed to fetch characters:", error);
        }
      }
    };

    fetchCharacters();
  }, [uniqueCharacterSlugs]);

  if (characters.length === 0) {
    return null;
  }

  const renderItem = ({ item }: { item: Character }) => {
    const imageSource = getCharacterImageSource(item.slug);
    return (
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
  surface: {
    flexDirection: "row",
    alignItems: "center",
    width: "48%",
    padding: 8,
    marginBottom: 12,
    borderRadius: 8,
  },
});

export default CharacterAvatars;
