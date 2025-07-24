import React, { useCallback, useMemo, useRef, useState } from "react";
import { View, Animated, TouchableOpacity } from "react-native";
import {
  Surface,
  Text,
  Appbar,
  ActivityIndicator,
  useTheme,
  Divider,
  ProgressBar,
} from "react-native-paper";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StackScreenProps } from "@react-navigation/stack";
import { Play, Character } from "../types";
import BottomBar from "../components/BottomBar";
import CharacterCard from "../components/CharacterCard";
import { usePlayNavigation } from "../hooks/usePlayNavigation";
import { useSceneData } from "../hooks/useSceneData";
import { useHideableNavigationBar } from "../hooks/useHideableNavigationBar";
import ActSceneNavigation from "../components/ActSceneNavigation";
import CharacterAvatars from "../components/CharacterAvatars";
import VerseList from "../components/VerseList";
import BottomSceneNavigation from "../components/BottomSceneNavigation";

type RootStackParamList = {
  Home: undefined;
  Play: { play: Play };
  Resume: { play: Play };
  Characters: { play: Play };
  Scenes: { play: Play };
};

type ScenesPageProps = StackScreenProps<RootStackParamList, "Scenes">;

export default function ScenesPage({ navigation, route }: ScenesPageProps) {
  const { play } = route.params;
  const { handleTabChange, handleHomePress } = usePlayNavigation(play);
  const insets = useSafeAreaInsets();
  const theme = useTheme();

  // Bottom sheet state
  const bottomSheetRef = useRef<BottomSheet>(null);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(
    null,
  );
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);
  const snapPoints = useMemo(() => ["25%"], []);

  // Handle character press
  const handleCharacterPress = useCallback(
    (character: Character) => {
      if (selectedCharacter?.slug === character.slug && isBottomSheetOpen) {
        // Same character clicked while sheet is open - close it
        bottomSheetRef.current?.close();
      } else {
        // Different character or sheet is closed - open with new character
        setSelectedCharacter(character);
        bottomSheetRef.current?.expand();
      }
    },
    [selectedCharacter, isBottomSheetOpen],
  );

  // Handle bottom sheet close
  const handleCloseBottomSheet = useCallback(() => {
    bottomSheetRef.current?.close();
    setIsBottomSheetOpen(false);
  }, []);

  // Handle bottom sheet state change
  const handleBottomSheetChange = useCallback((index: number) => {
    setIsBottomSheetOpen(index !== -1);
  }, []);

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
    translateY,
    handleScroll,
    onAppBarLayout,
    onNavLayout,
  } = useHideableNavigationBar();

  // Get current scene in the context of all scenes in the play
  const getCurrentGlobalSceneIndex = useCallback(() => {
    if (!selectedAct) return -1;

    let globalIndex = 0;
    for (const scene of scenes) {
      if (scene.act === selectedAct && scene.scene === selectedScene + 1) {
        return globalIndex;
      }
      globalIndex++;
    }
    return -1;
  }, [scenes, selectedAct, selectedScene]);

  const currentGlobalIndex = getCurrentGlobalSceneIndex();
  const isFirstScene = currentGlobalIndex <= 0;
  const isLastScene = currentGlobalIndex >= scenes.length - 1;

  // Calculate progress for scene-by-scene reading
  const progress =
    scenes.length > 0 ? (currentGlobalIndex + 1) / scenes.length : 0;

  const handlePrevious = useCallback(() => {
    if (isFirstScene) return;

    const prevScene = scenes[currentGlobalIndex - 1];
    if (prevScene) {
      // If different act, change act first
      if (prevScene.act !== selectedAct) {
        handleActChange(prevScene.act);
      }
      // Find the scene index within that act
      const actScenes = scenes.filter((s) => s.act === prevScene.act);
      const sceneIndex = actScenes.findIndex(
        (s) => s.scene === prevScene.scene,
      );
      handleSceneChange(sceneIndex);
    }
  }, [
    isFirstScene,
    scenes,
    currentGlobalIndex,
    selectedAct,
    handleActChange,
    handleSceneChange,
  ]);

  const handleNext = useCallback(() => {
    if (isLastScene) return;

    const nextScene = scenes[currentGlobalIndex + 1];
    if (nextScene) {
      // If different act, change act first
      if (nextScene.act !== selectedAct) {
        handleActChange(nextScene.act);
      }
      // Find the scene index within that act
      const actScenes = scenes.filter((s) => s.act === nextScene.act);
      const sceneIndex = actScenes.findIndex(
        (s) => s.scene === nextScene.scene,
      );
      handleSceneChange(sceneIndex);
    }
  }, [
    isLastScene,
    scenes,
    currentGlobalIndex,
    selectedAct,
    handleActChange,
    handleSceneChange,
  ]);

  if (loading) {
    return (
      <Surface style={{ flex: 1 }}>
        <Appbar.Header
          onLayout={onAppBarLayout}
          style={{ zIndex: 200, maxHeight: 48 }}
        >
          <View style={{ flex: 1 }} />

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              flex: 2,
            }}
          >
            <View style={{ paddingHorizontal: 8 }}>
              <Text variant="titleLarge">{play.title}</Text>
            </View>
          </View>

          <View style={{ flex: 1, alignItems: "flex-end" }}>
            <Appbar.Action
              icon="dots-vertical"
              onPress={() => {}}
              accessibilityLabel="Settings"
              style={{
                backgroundColor: theme.colors.surfaceVariant,
                borderRadius: 20,
                margin: 4,
              }}
            />
          </View>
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
        <View style={{ flex: 1 }} />

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            flex: 2,
          }}
        >
          <Appbar.Action
            icon="chevron-left"
            onPress={handlePrevious}
            disabled={isFirstScene}
            accessibilityLabel="Previous Scene"
            style={{ marginRight: 8 }}
          />

          <View style={{ paddingHorizontal: 8 }}>
            <Text variant="titleLarge">{play.title}</Text>
          </View>

          <Appbar.Action
            icon="chevron-right"
            onPress={handleNext}
            disabled={isLastScene}
            accessibilityLabel="Next Scene"
            style={{ marginLeft: 8 }}
          />
        </View>

        <View style={{ flex: 1, alignItems: "flex-end" }}>
          <Appbar.Action
            icon="dots-vertical"
            onPress={() => {}}
            accessibilityLabel="Settings"
            style={{
              backgroundColor: theme.colors.surfaceVariant,
              borderRadius: 20,
              margin: 4,
            }}
          />
        </View>
      </Appbar.Header>

      {selectedAct && currentActScenes.length > 0 ? (
        <Animated.ScrollView
          style={{
            flex: 1,
            // marginTop: contentPadding,
            marginTop: 48,
          }}
          contentContainerStyle={{
            padding: 16,
            paddingBottom: 32,
          }}
          showsVerticalScrollIndicator={true}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          {currentActScenes[selectedScene] && (
            <>
              {!versesLoading && verses.length > 0 && (
                <View style={{ marginBottom: 0 }}>
                  <CharacterAvatars
                    playKey={play.play_key}
                    verses={verses}
                    onCharacterPress={handleCharacterPress}
                  />
                </View>
              )}

              <Divider />
              <View style={{ marginBottom: 16, marginTop: 16 }}>
                <Text variant="titleSmall">
                  {currentActScenes[selectedScene].subtitle}
                </Text>
                <Text variant="bodySmall">
                  {currentActScenes[selectedScene].summary}
                </Text>
              </View>

              <Divider style={{ marginBottom: 16 }} />

              <VerseList loading={versesLoading} verses={verses} />

              <BottomSceneNavigation
                scenes={scenes}
                selectedAct={selectedAct}
                selectedScene={selectedScene}
                onActChange={handleActChange}
                onSceneChange={handleSceneChange}
              />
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
        <ProgressBar
          progress={progress}
          style={{
            backgroundColor: theme.colors.surfaceVariant,
          }}
          color={theme.colors.primary}
        />
      </Animated.View>

      <BottomBar
        value="read"
        onValueChange={handleTabChange}
        onHomePress={handleHomePress}
      />

      {/* Character Bottom Sheet */}
      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose={true}
        backgroundStyle={{ backgroundColor: "#F2F2F2" }}
        onChange={handleBottomSheetChange}
      >
        <TouchableOpacity
          onPress={handleCloseBottomSheet}
          activeOpacity={1}
          style={{ flex: 1 }}
        >
          <BottomSheetView
            style={{
              flex: 1,
              paddingHorizontal: 16,
              paddingTop: -8,
            }}
          >
            {selectedCharacter && (
              <CharacterCard
                character={selectedCharacter}
                onClose={handleCloseBottomSheet}
              />
            )}
          </BottomSheetView>
        </TouchableOpacity>
      </BottomSheet>
    </Surface>
  );
}
