import React from "react";
import { ScrollView, View } from "react-native";
import { Surface, Text, Appbar, ActivityIndicator } from "react-native-paper";
import { StackScreenProps } from "@react-navigation/stack";
import { Play } from "../types";
import BottomBar from "../components/BottomBar";
import { usePlayNavigation } from "../hooks/usePlayNavigation";
import { useSceneData } from "../hooks/useSceneData";
import InfoCard from "../components/InfoCard";
import ActSceneNavigation from "../components/ActSceneNavigation";
import CharacterAvatars from "../components/CharacterAvatars";
import VerseList from "../components/VerseList";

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
  const {
    scenes,
    verses,
    loading,
    versesLoading,
    selectedAct,
    selectedScene,
    currentActScenes,
    handleActChange,
    handleSceneChange,
  } = useSceneData(play.play_key);

  if (loading) {
    return (
      <Surface style={{ flex: 1 }}>
        <Appbar.Header>
          {/* <Appbar.BackAction onPress={() => navigation.goBack()} /> */}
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
        {/* <Appbar.BackAction onPress={() => navigation.goBack()} /> */}
        <Appbar.Content title={play.title} />
      </Appbar.Header>

      <ActSceneNavigation
        scenes={scenes}
        selectedAct={selectedAct}
        selectedScene={selectedScene}
        onActChange={handleActChange}
        onSceneChange={handleSceneChange}
      />

      {/* Scene Content */}
      {selectedAct && currentActScenes.length > 0 ? (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
          showsVerticalScrollIndicator={false}
        >
          {currentActScenes[selectedScene] && (
            <>
              {/* {currentActScenes[selectedScene].summary && ( */}
              <InfoCard
                title={currentActScenes[selectedScene].subtitle || "Résumé"}
                content={
                  currentActScenes[selectedScene].summary ||
                  "Aucun résumé disponible"
                }
              />
              {/* )} */}

              {!versesLoading && verses.length > 0 && (
                <View style={{ marginBottom: 16 }}>
                  <CharacterAvatars playKey={play.play_key} verses={verses} />
                </View>
              )}

              <VerseList loading={versesLoading} verses={verses} />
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
