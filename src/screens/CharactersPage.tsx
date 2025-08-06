import React, { useCallback, useEffect, useState } from "react";
import { ScrollView, View, TouchableOpacity, Modal } from "react-native";
import {
  Surface,
  Text,
  ActivityIndicator,
  Divider,
  IconButton,
  useTheme,
} from "react-native-paper";
import { Image } from "expo-image";
import { StackScreenProps } from "@react-navigation/stack";
import { Play, Character } from "../types";
import BottomBar from "../components/BottomBar";
import CharacterCard from "../components/CharacterCard";
import ClickableText from "../components/ClickableText";
import PlayAppBar from "../components/PlayAppBar";
import { usePlayNavigation } from "../hooks/usePlayNavigation";
import { getPlayCharacters } from "../services/playService";
import {
  getCharacterImageSource,
  getPlayGraphImageSource,
} from "../assets/imageMap";
import {
  getCharacterAltText,
  getGraphAltText,
} from "../utils/altTextDescriptions";

type RootStackParamList = {
  Home: undefined;
  PlayInfo: { play: Play };
  Characters: { play: Play };
};

type CharactersPageProps = StackScreenProps<RootStackParamList, "Characters">;

export default function CharactersPage({
  navigation,
  route,
}: CharactersPageProps) {
  const { play } = route.params;
  const theme = useTheme();
  const { handleTabChange, handleHomePress } = usePlayNavigation(play);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [showGraphModal, setShowGraphModal] = useState(false);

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

  const principalCharacter = characters.find((char) => char.principal);
  const featuredCharacters = characters.filter(
    (char) => char.featured && !char.principal,
  );
  const otherCharacters = characters.filter((char) => !char.featured);
  const graphImageSource = getPlayGraphImageSource(play.play_key.toLowerCase());

  const openGraphModal = useCallback(() => {
    setShowGraphModal(true);
  }, []);

  const closeGraphModal = useCallback(() => {
    setShowGraphModal(false);
  }, []);

  return (
    <Surface style={{ flex: 1 }}>
      <PlayAppBar
        title={play.title}
        variant="simple"
        onBack={() => navigation.goBack()}
        onSettings={() => {}}
      />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 32,
          alignItems: "center",
        }}
        contentInsetAdjustmentBehavior="automatic"
      >
        {loading ? (
          <ActivityIndicator size="large" style={{ marginTop: 32 }} />
        ) : (
          <View style={{ maxWidth: 800, width: "100%" }}>
            {graphImageSource && (
              <>
                <TouchableOpacity
                  onPress={openGraphModal}
                  activeOpacity={0.8}
                  style={{ marginBottom: 24 }}
                >
                  <Image
                    source={graphImageSource}
                    style={{
                      width: "100%",
                      height: 500,
                      borderRadius: 8,
                    }}
                    contentFit="contain"
                    accessible={true}
                    accessibilityLabel={getGraphAltText(
                      play.play_key.toLowerCase(),
                    )}
                  />
                </TouchableOpacity>
              </>
            )}

            {principalCharacter && (
              <>
                <Text variant="headlineMedium" style={{ marginBottom: 12 }}>
                  Le personnage principal
                </Text>
                <CharacterCard character={principalCharacter} play={play} />
              </>
            )}

            {featuredCharacters.length > 0 && (
              <>
                <Text
                  variant="headlineSmall"
                  style={{
                    marginBottom: 12,
                    marginTop: principalCharacter ? 16 : 0,
                  }}
                >
                  Les principaux personnages
                </Text>
                {featuredCharacters.map((character) => (
                  <CharacterCard
                    key={character.id}
                    character={character}
                    play={play}
                  />
                ))}
              </>
            )}

            {otherCharacters.length > 0 && (
              <>
                <Text
                  variant="headlineSmall"
                  style={{
                    marginBottom: 12,
                    marginTop:
                      principalCharacter || featuredCharacters.length > 0
                        ? 16
                        : 0,
                  }}
                >
                  Les autres personnages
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
                            contentFit="cover"
                            accessible={true}
                            accessibilityLabel={getCharacterAltText(
                              character.slug,
                            )}
                          />
                        )}
                        <View style={{ flex: 1 }}>
                          <Text
                            variant="titleMedium"
                            style={{ marginBottom: 4 }}
                          >
                            {character.name || ""}
                          </Text>
                          <ClickableText
                            text={character.long_bio || ""}
                            play={play}
                            variant="bodyMedium"
                            style={{ textAlign: "left" }}
                          />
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
          </View>
        )}
      </ScrollView>

      <BottomBar
        value="characters"
        onValueChange={handleTabChange}
        onHomePress={handleHomePress}
      />

      {graphImageSource && (
        <Modal
          visible={showGraphModal}
          transparent={true}
          animationType="fade"
          onRequestClose={closeGraphModal}
        >
          <TouchableOpacity
            activeOpacity={1}
            onPress={closeGraphModal}
            style={{
              flex: 1,
              backgroundColor: theme.colors.background,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <IconButton
              icon="close"
              iconColor={theme.colors.onSurface}
              size={28}
              onPress={closeGraphModal}
              style={{
                position: "absolute",
                top: 60,
                right: 16,
                zIndex: 10,
                backgroundColor: theme.colors.surface,
                elevation: 4,
              }}
            />
            <Image
              source={graphImageSource}
              style={{
                width: "100%",
                height: "100%",
              }}
              contentFit="contain"
              accessible={true}
              accessibilityLabel={getGraphAltText(play.play_key.toLowerCase())}
            />
          </TouchableOpacity>
        </Modal>
      )}
    </Surface>
  );
}
