import React from "react";
import { ScrollView, View, Image } from "react-native";
import { useTheme } from "react-native-paper";
import { Verse } from "../types";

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
    const uniqueSlugs = Array.from(
      new Set(verses.map((verse) => verse.char_slug).filter(Boolean)),
    );
    return uniqueSlugs;
  };

  const uniqueCharacterSlugs = getUniqueCharacterSlugs();

  if (uniqueCharacterSlugs.length === 0) {
    return null;
  }

  return (
    <View style={{ marginVertical: 16 }}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {uniqueCharacterSlugs.map((charSlug) => (
          <View key={charSlug} style={{ marginHorizontal: 4 }}>
            <Image
              source={{
                uri: `../assets/characters/${playKey}/${charSlug}_small.webp`,
              }}
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                backgroundColor: theme.colors.surfaceVariant,
              }}
              resizeMode="cover"
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default CharacterAvatars;
