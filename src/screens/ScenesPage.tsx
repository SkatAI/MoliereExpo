import React, { useCallback, useEffect, useState } from "react";
import { ScrollView, View, TouchableOpacity } from "react-native";
import {
  Surface,
  Text,
  Appbar,
  useTheme,
  ActivityIndicator,
} from "react-native-paper";
import { StackScreenProps } from "@react-navigation/stack";
import { Play, Scene } from "../types";
import BottomBar from "../components/BottomBar";
import { usePlayNavigation } from "../hooks/usePlayNavigation";
import { getPlayScenes } from "../services/playService";
import { toRoman } from "../utils/romanNumerals";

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
  const [loading, setLoading] = useState(true);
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

  useEffect(() => {
    loadScenes();
  }, [loadScenes]);

  const getActNumbers = () => {
    const actNumbers = Array.from(
      new Set(scenes.map((scene) => scene.act)),
    ).sort((a, b) => a - b);
    return actNumbers;
  };

  const getScenesByAct = (act: number) => {
    return scenes.filter((scene) => scene.act === act);
  };

  const handleActChange = (actNumber: number) => {
    setSelectedAct(actNumber);
    setSelectedScene(0);
  };

  const handleSceneChange = (sceneIndex: number) => {
    setSelectedScene(sceneIndex);
  };

  const currentActScenes = selectedAct ? getScenesByAct(selectedAct) : [];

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
              variant="headlineSmall"
              style={{ marginBottom: 4, marginRight: 16 }}
            >
              Acte :
            </Text>

            {getActNumbers().map((actNumber) => (
              <TouchableOpacity
                key={actNumber}
                onPress={() => handleActChange(actNumber)}
                style={{ marginHorizontal: 12 }}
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
                variant="bodyMedium"
                style={{ marginBottom: 2, marginRight: 16 }}
              >
                Scène :
              </Text>

              {currentActScenes.map((scene, index) => (
                <TouchableOpacity
                  key={`${scene.act}-${scene.scene}`}
                  onPress={() => handleSceneChange(index)}
                  style={{ marginHorizontal: 10 }}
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
              <Text variant="headlineSmall" style={{ marginBottom: 8 }}>
                Acte {toRoman(currentActScenes[selectedScene].act)}, Scène{" "}
                {currentActScenes[selectedScene].scene}
              </Text>
              {currentActScenes[selectedScene].personnages && (
                <Text
                  variant="bodyMedium"
                  style={{ opacity: 0.7, marginBottom: 8 }}
                >
                  {currentActScenes[selectedScene].personnages}
                </Text>
              )}
              {currentActScenes[selectedScene].subtitle && (
                <Text
                  variant="bodySmall"
                  style={{ opacity: 0.6, marginBottom: 8 }}
                >
                  {currentActScenes[selectedScene].subtitle}
                </Text>
              )}
              {currentActScenes[selectedScene].summary && (
                <Text variant="bodyMedium">
                  {currentActScenes[selectedScene].summary}
                </Text>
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
