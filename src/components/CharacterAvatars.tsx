import React from "react";
import { ScrollView, View, Image } from "react-native";
import { useTheme, Text } from "react-native-paper";
import { Verse } from "../types";
import { getCharacterImageSource } from "../assets/characterImageMap";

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

  const uniqueCharacterSlugs = getUniqueCharacterSlugs();

  if (uniqueCharacterSlugs.length === 0) {
    return null;
  }

  return (
    <View style={{ marginVertical: 16 }}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {uniqueCharacterSlugs.map((charSlug) => {
          const imageSource = getCharacterImageSource(charSlug);
          if (!imageSource) return null;

          return (
            <View
              key={charSlug}
              style={{ marginHorizontal: 4, alignItems: "center" }}
            >
              <Image
                source={imageSource}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  backgroundColor: theme.colors.surfaceVariant,
                }}
                resizeMode="cover"
              />
              <Text
                variant="bodySmall"
                style={{
                  marginTop: 4,
                  maxWidth: 50,
                  textTransform: "capitalize",
                }}
                numberOfLines={1}
              >
                {charSlug.split("_").pop()?.replace(/-/g, " ")}
              </Text>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default CharacterAvatars;
