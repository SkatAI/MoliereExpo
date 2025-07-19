import React from "react";
import { View, Animated } from "react-native";
import { Surface, Text, Appbar, ActivityIndicator } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StackScreenProps } from "@react-navigation/stack";
import { Play } from "../types";
import BottomBar from "../components/BottomBar";
import { usePlayNavigation } from "../hooks/usePlayNavigation";
import { useSceneData } from "../hooks/useSceneData";
import { useHideableNavigationBar } from "../hooks/useHideableNavigationBar";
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
  const insets = useSafeAreaInsets();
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

  const {
    appBarHeight,
    navHeight,
    translateY,
    contentPadding,
    handleScroll,
    onAppBarLayout,
    onNavLayout,
  } = useHideableNavigationBar();


  if (loading) {
    return (
      <Surface style={{ flex: 1 }}>
        <Appbar.Header
          onLayout={onAppBarLayout}
          style={{ zIndex: 200, maxHeight: 48 }}
        >
          {/* <Appbar.BackAction onPress={() => navigation.goBack()} /> */}
          <Appbar.Content title={play.title} titleStyle={{ fontSize: 16 }} />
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
      <Appbar.Header
        onLayout={onAppBarLayout}
        style={{ zIndex: 200, maxHeight: 48 }}
      >
        {/* <Appbar.BackAction onPress={() => navigation.goBack()} /> */}
        <Appbar.Content title={play.title} titleStyle={{ fontSize: 16 }} />
      </Appbar.Header>

      {/* Scene Content */}
      {selectedAct && currentActScenes.length > 0 ? (
        <Animated.ScrollView
          style={{
            flex: 1,
            marginTop: contentPadding,
          }}
          contentContainerStyle={{
            padding: 16,
            paddingBottom: 32,
          }}
          showsVerticalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          {currentActScenes[selectedScene] && (
            <>
              <InfoCard
                title={currentActScenes[selectedScene].subtitle || "Résumé"}
                content={
                  currentActScenes[selectedScene].summary ||
                  "Aucun résumé disponible"
                }
              />

              {!versesLoading && verses.length > 0 && (
                <View style={{ marginBottom: 16 }}>
                  <CharacterAvatars playKey={play.play_key} verses={verses} />
                </View>
              )}

              <VerseList loading={versesLoading} verses={verses} />
            </>
          )}
        </Animated.ScrollView>
      ) : (
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text variant="bodyMedium" style={{ opacity: 0.6 }}>
            Aucune scène disponible
          </Text>
        </View>
      )}

      <Animated.View
        onLayout={onNavLayout}
        style={{
          position: "absolute",
          top: appBarHeight + insets.top,
          left: 0,
          right: 0,
          zIndex: 100,
          transform: [
            {
              translateY: translateY,
            },
          ],
        }}
      >
        <ActSceneNavigation
          scenes={scenes}
          selectedAct={selectedAct}
          selectedScene={selectedScene}
          onActChange={handleActChange}
          onSceneChange={handleSceneChange}
        />
      </Animated.View>

      <BottomBar
        value="read"
        onValueChange={handleTabChange}
        onHomePress={handleHomePress}
      />
    </Surface>
  );
}
