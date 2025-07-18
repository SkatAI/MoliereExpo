import React, { useCallback, useEffect, useState } from "react";
import { ScrollView, View, Image } from "react-native";
import {
  Surface,
  Text,
  Appbar,
  Card,
  ActivityIndicator,
  Divider,
} from "react-native-paper";
import { StackScreenProps } from "@react-navigation/stack";
import { Play, Character } from "../types";
import BottomBar from "../components/BottomBar";
import { usePlayNavigation } from "../hooks/usePlayNavigation";
import { getPlayCharacters } from "../services/playService";
import { getCharacterImageSource } from "../assets/characterImageMap";

type RootStackParamList = {
  Home: { plays: Play[] };
  Play: { play: Play; plays: Play[] };
  Resume: { play: Play; plays: Play[] };
  Characters: { play: Play; plays: Play[] };
};

type CharactersPageProps = StackScreenProps<RootStackParamList, "Characters">;

export default function CharactersPage({
  navigation,
  route,
}: CharactersPageProps) {
  const { play, plays } = route.params;
  const { handleTabChange, handleHomePress } = usePlayNavigation(plays, play);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);

  const loadCharacters = useCallback(async () => {
    try {
      setLoading(true);
      const playCharacters = await getPlayCharacters(play.play_key);
      setCharacters(playCharacters);
    } catch (error) {
      console.error("Error loading characters:", error);
    } finally {
      setLoading(false);
    }
  }, [play.play_key]);

  useEffect(() => {
    loadCharacters();
  }, [loadCharacters]);

  const featuredCharacters = characters.filter((char) => char.featured);
  const otherCharacters = characters.filter((char) => !char.featured);

  return (
    <Surface style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={play.title} />
      </Appbar.Header>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        contentInsetAdjustmentBehavior="automatic"
      >
        {loading ? (
          <ActivityIndicator size="large" style={{ marginTop: 32 }} />
        ) : (
          <>
            {featuredCharacters.length > 0 && (
              <>
                <Text variant="headlineMedium" style={{ marginBottom: 12 }}>
                  Personnages principaux
                </Text>
                {featuredCharacters.map((character) => {
                  const imageSource = getCharacterImageSource(character.slug);
                  return (
                    <Card key={character.id} style={{ marginBottom: 16 }}>
                      <Card.Content>
                        {imageSource && (
                          <View
                            style={{ alignItems: "center", marginBottom: 12 }}
                          >
                            <Image
                              source={imageSource}
                              style={{
                                width: 128,
                                height: 128,
                                borderRadius: 64,
                              }}
                            />
                          </View>
                        )}
                        <Text
                          variant="titleLarge"
                          style={{ textAlign: "center", marginBottom: 2 }}
                        >
                          {character.name}
                        </Text>
                        <Text
                          variant="bodyLarge"
                          style={{ textAlign: "left", marginBottom: 2 }}
                        >
                          {character.bio}
                        </Text>
                        <Text
                          variant="bodyMedium"
                          style={{ textAlign: "left", marginBottom: 8 }}
                        >
                          {character.long_bio}
                        </Text>
                      </Card.Content>
                    </Card>
                  );
                })}
              </>
            )}

            {otherCharacters.length > 0 && (
              <>
                <Text
                  variant="headlineSmall"
                  style={{ marginBottom: 12, marginTop: 16 }}
                >
                  Autres personnages
                </Text>
                {otherCharacters.map((character, index) => {
                  const imageSource = getCharacterImageSource(character.slug);
                  return (
                    <View key={character.id}>
                      <View
                        style={{ flexDirection: "row", paddingVertical: 16 }}
                      >
                        {imageSource && (
                          <Image
                            source={imageSource}
                            style={{
                              width: 64,
                              height: 64,
                              borderRadius: 32,
                              marginRight: 16,
                            }}
                          />
                        )}
                        <View style={{ flex: 1 }}>
                          <Text
                            variant="titleMedium"
                            style={{ marginBottom: 4 }}
                          >
                            {character.name}
                          </Text>
                          <Text
                            variant="bodyMedium"
                            style={{ textAlign: "left" }}
                          >
                            {character.long_bio}
                          </Text>
                        </View>
                      </View>
                      {index < otherCharacters.length - 1 && <Divider />}
                    </View>
                  );
                })}
              </>
            )}

            {characters.length === 0 && !loading && (
              <Text
                variant="bodyMedium"
                style={{ opacity: 0.6, textAlign: "center", marginTop: 32 }}
              >
                Aucun personnage disponible
              </Text>
            )}
          </>
        )}
      </ScrollView>

      <BottomBar
        value="characters"
        onValueChange={handleTabChange}
        onHomePress={handleHomePress}
      />
    </Surface>
  );
}
