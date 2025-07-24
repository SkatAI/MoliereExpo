import React, { useEffect, useState } from "react";
import {
  View,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { Text, Surface, useTheme } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { getCharacterImageSource } from "../assets/imageMap";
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
      const result = await getCharactersBySlugs(uniqueCharacterSlugs);
      // Sort characters: principal first, then featured, then non-featured
      const sortedCharacters = result.sort((a, b) => {
        if (a.principal && !b.principal) return -1;
        if (!a.principal && b.principal) return 1;
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return 0;
      });
      setCharacters(sortedCharacters);
    };

    fetchCharacters();
  }, [uniqueCharacterSlugs]);

  if (characters.length === 0) {
    return null;
  }

  const renderItem = ({ item }: { item: Character }) => {
    const imageSource = getCharacterImageSource(item.slug);
    const isFeatured = item.featured;

    const content = (
      <Surface style={styles.surface} elevation={0}>
        {imageSource && (
          <View style={styles.avatarContainer}>
            <Image source={imageSource} style={styles.avatar} />
            {isFeatured && (
              <View
                style={[
                  styles.infoIconContainer,
                  { backgroundColor: theme.colors.primary },
                ]}
              >
                <MaterialCommunityIcons
                  name="information"
                  size={12}
                  color={theme.colors.onPrimary}
                />
              </View>
            )}
          </View>
        )}
        <View style={{ flex: 1 }}>
          <Text variant="titleSmall">{item.name || ""}</Text>
          <Text variant="bodySmall">{item.bio || ""}</Text>
        </View>
      </Surface>
    );

    if (isFeatured) {
      return (
        <TouchableOpacity
          onPress={() => onCharacterPress?.(item)}
          activeOpacity={0.7}
          style={styles.touchable}
          accessibilityRole="button"
          accessibilityLabel={`Voir la fiche de ${item.name}`}
          accessibilityHint="Appuyer pour voir plus d'informations sur ce personnage"
        >
          {content}
        </TouchableOpacity>
      );
    }

    return <View style={styles.touchable}>{content}</View>;
  };

  return (
    <FlatList
      data={characters}
      renderItem={renderItem}
      keyExtractor={(item) => item.id?.toString() || item.slug}
      scrollEnabled={false}
      contentContainerStyle={{ paddingTop: 0, paddingBottom: 8 }}
    />
  );
};

const styles = StyleSheet.create({
  touchable: {
    marginBottom: 0,
  },
  surface: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderRadius: 8,
  },
  avatarContainer: {
    position: "relative",
    marginRight: 12,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  infoIconContainer: {
    position: "absolute",
    bottom: -2,
    right: -2,
    width: 12,
    height: 12,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
});

export default CharacterAvatars;
