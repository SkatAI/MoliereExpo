import React, { useCallback, useEffect, useState, useMemo } from "react";
import { ScrollView, View, TouchableOpacity, Image } from "react-native";
import {
  Surface,
  Text,
  Appbar,
  useTheme,
  ActivityIndicator,
} from "react-native-paper";
import { StackScreenProps } from "@react-navigation/stack";
import { Play, Scene, Verse } from "../types";
import BottomBar from "../components/BottomBar";
import { usePlayNavigation } from "../hooks/usePlayNavigation";
import { getPlayScenes, getSceneVerses } from "../services/playService";
import { toRoman } from "../utils/romanNumerals";
import InfoCard from "../components/InfoCard";

type RootStackParamList = {
  Home: { plays: Play[] };
  Play: { play: Play; plays: Play[] };
  Resume: { play: Play; plays: Play[] };
  Characters: { play: Play; plays: Play[] };
  Scenes: { play: Play; plays: Play[] };
};

type ScenesPageProps = StackScreenProps<RootStackParamList, "Scenes">;

export default function ScenesPage({ navigation, route }: ScenesPageProps) {
  const { play, plays } = route.params;
  const { handleTabChange, handleHomePress } = usePlayNavigation(plays, play);
  const theme = useTheme();
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [verses, setVerses] = useState<Verse[]>([]);
  const [loading, setLoading] = useState(true);
  const [versesLoading, setVersesLoading] = useState(false);
  const [selectedAct, setSelectedAct] = useState<number | null>(null);
  const [selectedScene, setSelectedScene] = useState<number>(0);

  const loadScenes = useCallback(async () => {
    try {
      setLoading(true);
      const playScenes = await getPlayScenes(play.play_key);
      setScenes(playScenes);
      if (playScenes.length > 0) {
        setSelectedAct(1);
        setSelectedScene(0);
      }
    } catch (error) {
      console.error("Error loading scenes:", error);
    } finally {
      setLoading(false);
    }
  }, [play.play_key]);

  const getScenesByAct = (act: number) => {
    return scenes.filter((scene) => scene.act === act);
  };

  const currentActScenes = useMemo(() => {
    return selectedAct ? scenes.filter((scene) => scene.act === selectedAct) : [];
  }, [selectedAct, scenes]);

  const loadVerses = useCallback(
    async (sceneIndex: number) => {
      if (!selectedAct || !currentActScenes[sceneIndex]) return;

      try {
        setVersesLoading(true);
        const scene = currentActScenes[sceneIndex];
        const sceneVerses = await getSceneVerses(
          play.play_key,
          scene.act,
          scene.scene,
        );
        setVerses(sceneVerses);
      } catch (error) {
        console.error("Error loading verses:", error);
        setVerses([]);
      } finally {
        setVersesLoading(false);
      }
    },
    [play.play_key, selectedAct, currentActScenes],
  );

  useEffect(() => {
    loadScenes();
  }, [loadScenes]);

  useEffect(() => {
    if (selectedAct && currentActScenes.length > 0) {
      loadVerses(0);
    }
  }, [selectedAct, currentActScenes, loadVerses]);

  const getActNumbers = () => {
    const actNumbers = Array.from(
      new Set(scenes.map((scene) => scene.act)),
    ).sort((a, b) => a - b);
    return actNumbers;
  };

  const handleActChange = (actNumber: number) => {
    setSelectedAct(actNumber);
    setSelectedScene(0);
    setVerses([]);
  };

  const handleSceneChange = (sceneIndex: number) => {
    setSelectedScene(sceneIndex);
    loadVerses(sceneIndex);
  };

  const getUniqueCharacterSlugs = () => {
    const uniqueSlugs = Array.from(
      new Set(verses.map((verse) => verse.char_slug).filter(Boolean)),
    );
    return uniqueSlugs;
  };

  if (loading) {
    return (
      <Surface style={{ flex: 1 }}>
        <Appbar.Header>
          <Appbar.BackAction onPress={() => navigation.goBack()} />
          <Appbar.Content title={play.title} />
        </Appbar.Header>
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator size="large" />
        </View>
        <BottomBar
          value="read"
          onValueChange={handleTabChange}
          onHomePress={handleHomePress}
        />
      </Surface>
    );
  }

  return (
    <Surface style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={play.title} />
      </Appbar.Header>

      {/* Acts Header */}
      <View
        style={{
          borderBottomWidth: 0,
          // borderBottomColor: theme.colors.outline,
          backgroundColor: theme.colors.surface,
        }}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ padding: 8 }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text
              variant="titleMedium"
              style={{ marginBottom: 4, marginRight: 0 }}
            >
              Acte :
            </Text>

            {getActNumbers().map((actNumber) => (
              <TouchableOpacity
                key={actNumber}
                onPress={() => handleActChange(actNumber)}
                style={{ marginHorizontal: 4 }}
              >
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: selectedAct === actNumber ? "bold" : "normal",
                    color:
                      selectedAct === actNumber
                        ? theme.colors.primary
                        : theme.colors.onSurfaceVariant,
                    borderBottomWidth: selectedAct === actNumber ? 2 : 0,
                    borderBottomColor: theme.colors.primary,
                    paddingBottom: 2,
                  }}
                >
                  {toRoman(actNumber)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Scenes Header */}
      {selectedAct && currentActScenes.length > 0 && (
        <View
          style={{
            borderBottomWidth: 0,
            // borderBottomColor: theme.colors.outline,
            backgroundColor: theme.colors.surface,
          }}
        >
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={true}
            contentContainerStyle={{ alignItems: "center" }}
            style={{ padding: 8 }}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text
                variant="titleMedium"
                style={{ marginBottom: 2, marginRight: 4 }}
              >
                Scène :
              </Text>

              {currentActScenes.map((scene, index) => (
                <TouchableOpacity
                  key={`${scene.act}-${scene.scene}`}
                  onPress={() => handleSceneChange(index)}
                  style={{ marginHorizontal: 4 }}
                >
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: selectedScene === index ? "bold" : "normal",
                      color:
                        selectedScene === index
                          ? theme.colors.primary
                          : theme.colors.onSurfaceVariant,
                      borderBottomWidth: selectedScene === index ? 2 : 0,
                      borderBottomColor: theme.colors.primary,
                      paddingBottom: 2,
                    }}
                  >
                    {scene.scene}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>
      )}

      {/* Scene Content */}
      {selectedAct && currentActScenes.length > 0 ? (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
          showsVerticalScrollIndicator={false}
        >
          {currentActScenes[selectedScene] && (
            <>
              {currentActScenes[selectedScene].subtitle &&
                currentActScenes[selectedScene].summary && (
                  <InfoCard
                    title={currentActScenes[selectedScene].subtitle}
                    content={currentActScenes[selectedScene].summary}
                  />
                )}

              {!versesLoading && verses.length > 0 && (
                <View style={{ marginBottom: 16 }}>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 4 }}
                  >
                    {getUniqueCharacterSlugs().map((charSlug) => (
                      <View key={charSlug} style={{ marginHorizontal: 4 }}>
                        <Image
                          source={{
                            uri: `../assets/characters/${play.play_key}/${charSlug}_small.webp`,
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
              )}

              {currentActScenes[selectedScene].personnages && (
                <Text
                  variant="titleSmall"
                  style={{ opacity: 0.7, marginBottom: 16 }}
                >
                  {currentActScenes[selectedScene].personnages}
                </Text>
              )}

              {versesLoading ? (
                <View
                  style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                    paddingVertical: 32,
                  }}
                >
                  <ActivityIndicator size="large" />
                </View>
              ) : (
                verses.map((verse, index) => (
                  <View key={verse.id || index} style={{ marginBottom: 16 }}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "baseline",
                        marginBottom: 4,
                      }}
                    >
                      <Text
                        variant="bodySmall"
                        style={{
                          opacity: 0.4,
                          marginRight: 8,
                          minWidth: 24,
                        }}
                      >
                        {verse.verse_id}
                      </Text>
                      <Text
                        variant="titleSmall"
                        style={{
                          color: theme.colors.primary,
                          fontWeight: "600",
                        }}
                      >
                        {verse.char}
                      </Text>
                    </View>

                    <View style={{ marginBottom: 8 }}>
                      <Text
                        variant="bodyMedium"
                        style={{
                          fontFamily: "sans-serif",
                          textAlign: "left",
                          lineHeight: 20,
                        }}
                      >
                        {verse.modern}
                      </Text>
                    </View>

                    <View>
                      <Text
                        variant="bodyMedium"
                        style={{
                          fontFamily: "serif",
                          fontStyle: "italic",
                          textAlign: "right",
                          opacity: 0.7,
                          lineHeight: 20,
                        }}
                      >
                        {verse.original}
                      </Text>
                    </View>
                  </View>
                ))
              )}
            </>
          )}
        </ScrollView>
      ) : (
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text variant="bodyMedium" style={{ opacity: 0.6 }}>
            Aucune scène disponible
          </Text>
        </View>
      )}

      <BottomBar
        value="read"
        onValueChange={handleTabChange}
        onHomePress={handleHomePress}
      />
    </Surface>
  );
}
