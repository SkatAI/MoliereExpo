import React, { useEffect, useState, useMemo, useCallback } from "react";
import {
  View,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Text, Surface } from "react-native-paper";
import { getCharacterImageSource } from "../assets/imageMap";
import { getCharacterAltText } from "../utils/altTextDescriptions";
import { Character, Verse } from "../types";
import { getCharactersBySlugs } from "../services/playService";

interface CharacterAvatarsProps {
  playKey: string;
  verses: Verse[];
  onCharacterPress?: (character: Character) => void;
  loading?: boolean;
}

const CharacterAvatars: React.FC<CharacterAvatarsProps> = React.memo(
  ({ playKey, verses, onCharacterPress, loading = false }) => {
    // Memoize unique character slugs to prevent recalculation on every render
    const uniqueCharacterSlugs = useMemo(() => {
      return Array.from(
        new Set(verses.map((verse) => verse.char_slug).filter(Boolean)),
      );
    }, [verses]);

    const [characters, setCharacters] = useState<Character[]>([]);

    useEffect(() => {
      // Create AbortController for cleanup
      const abortController = new AbortController();

      const fetchCharacters = async () => {
        try {
          const result = await getCharactersBySlugs(uniqueCharacterSlugs);

          // Check if component is still mounted
          if (abortController.signal.aborted) {
            return;
          }

          // Sort characters: principal first, then featured, then non-featured
          const sortedCharacters = result.sort((a, b) => {
            if (a.principal && !b.principal) return -1;
            if (!a.principal && b.principal) return 1;
            if (a.featured && !b.featured) return -1;
            if (!a.featured && b.featured) return 1;
            return 0;
          });
          setCharacters(sortedCharacters);
        } catch (error) {
          if (!abortController.signal.aborted) {
            console.error("Failed to fetch characters:", error);
          }
        }
      };

      if (uniqueCharacterSlugs.length > 0) {
        fetchCharacters();
      }

      // Cleanup function
      return () => {
        abortController.abort();
      };
    }, [uniqueCharacterSlugs]);

    const renderItem = useCallback(
      ({ item }: { item: Character }) => {
        const imageSource = getCharacterImageSource(item.slug);

        const content = (
          <Surface style={styles.surface} elevation={0}>
            {imageSource && (
              <View style={styles.avatarContainer}>
                <Image
                  source={imageSource}
                  style={styles.avatar}
                  accessible={true}
                  accessibilityLabel={getCharacterAltText(item.slug)}
                />
              </View>
            )}
            <Text
              variant="titleSmall"
              style={styles.characterName}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.7}
            >
              {item.name || ""}
            </Text>
          </Surface>
        );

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
      },
      [onCharacterPress],
    );

    // Memoize key extractor to prevent re-renders
    const keyExtractor = useCallback(
      (item: Character) => item.id?.toString() || item.slug,
      [],
    );

    // Render placeholder when loading or when characters are being fetched
    if (
      loading ||
      (characters.length === 0 && uniqueCharacterSlugs.length > 0)
    ) {
      return (
        <View style={styles.container}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.scrollContainer}
          >
            {/* Render 3 placeholder character items */}
            {[1, 2, 3].map((index) => (
              <View key={`placeholder-${index}`} style={styles.characterItem}>
                <View style={styles.touchable}>
                  <Surface
                    style={[styles.surface, { opacity: 0.3, minHeight: 97 }]}
                    elevation={0}
                  >
                    <View style={styles.avatarContainer}>
                      <View
                        style={[
                          styles.avatar,
                          { backgroundColor: "transparent" },
                        ]}
                      />
                    </View>
                    <View
                      style={[
                        styles.characterName,
                        {
                          backgroundColor: "transparent",
                          height: 20,
                          marginTop: 4,
                        },
                      ]}
                    />
                  </Surface>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      );
    }

    // Don't render anything if there are no characters to show
    if (characters.length === 0 && uniqueCharacterSlugs.length === 0) {
      return null;
    }

    return (
      <View style={styles.container}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContainer}
        >
          {characters.map((character) => (
            <View key={keyExtractor(character)} style={styles.characterItem}>
              {renderItem({ item: character })}
            </View>
          ))}
        </ScrollView>
      </View>
    );
  },
);

CharacterAvatars.displayName = "CharacterAvatars";

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  scrollContainer: {
    paddingRight: 16,
    paddingLeft: 0,
  },
  characterItem: {
    marginHorizontal: 8,
  },
  touchable: {
    marginBottom: 0,
  },
  surface: {
    flexDirection: "column",
    alignItems: "center",
    padding: 8,
    borderRadius: 8,
  },
  avatarContainer: {
    position: "relative",
    marginBottom: 8,
  },
  avatar: {
    width: 48,
    height: 48,
  },
  characterName: {
    textAlign: "center",
    maxWidth: 80,
  },
});

export default CharacterAvatars;
