import React, {
  useCallback,
  useMemo,
  useRef,
  useState,
  useEffect,
} from "react";
import { View, Animated, ScrollView } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { runOnJS } from "react-native-reanimated";
import {
  Surface,
  Text,
  ActivityIndicator,
  useTheme,
  Divider,
  ProgressBar,
} from "react-native-paper";
import BottomSheet from "@gorhom/bottom-sheet";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StackScreenProps } from "@react-navigation/stack";
import { Play, Character } from "../types";
import BottomBar from "../components/BottomBar";
import CharacterBottomSheet from "../components/CharacterBottomSheet";
import PlayAppBar from "../components/PlayAppBar";
import { usePlayNavigation } from "../hooks/usePlayNavigation";
import { useSceneData } from "../hooks/useSceneData";
import { useHideableNavigationBar } from "../hooks/useHideableNavigationBar";
import ActSceneNavigation from "../components/ActSceneNavigation";
import CharacterAvatars from "../components/CharacterAvatars";
import VerseList from "../components/VerseList";
import BottomSceneNavigation from "../components/BottomSceneNavigation";
import SceneSummary from "../components/SceneSummary";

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
  const scrollViewRef = useRef<ScrollView>(null);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(
    null,
  );
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);
  const snapPoints = useMemo(() => ["40%"], []);

  // Handle character press
  const handleCharacterPress = useCallback(
    (character: Character) => {
      if (selectedCharacter?.slug === character.slug && isBottomSheetOpen) {
        // Same character clicked while sheet is open - close it
        bottomSheetRef.current?.close();
      } else {
        // Different character or sheet is closed - open with new character
        setSelectedCharacter(character);
        bottomSheetRef.current?.snapToIndex(0); // Open to first snap point (s50%)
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

  // Handle scroll to top when changing scenes
  const scrollToTop = useCallback(() => {
    scrollViewRef.current?.scrollTo({ y: 0, animated: true });
  }, []);

  const {
    scenes,
    verses,
    loading,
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

  // Cleanup for BottomSheet ref and async operations
  useEffect(() => {
    const currentBottomSheet = bottomSheetRef.current;
    return () => {
      // Close bottom sheet on unmount
      currentBottomSheet?.close();
    };
  }, []);

  // Get current scene in the context of all scenes in the play (memoized)
  const getCurrentGlobalSceneIndex = useMemo(() => {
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

  const currentGlobalIndex = getCurrentGlobalSceneIndex;
  const isFirstScene = currentGlobalIndex <= 0;
  const isLastScene = currentGlobalIndex >= scenes.length - 1;

  // Calculate progress for scene-by-scene reading
  const progress =
    scenes.length > 0 ? (currentGlobalIndex + 1) / scenes.length : 0;

  // Memoize filtered scenes to avoid repeated computation
  const scenesByAct = useMemo(() => {
    const grouped = new Map();
    scenes.forEach((scene) => {
      if (!grouped.has(scene.act)) {
        grouped.set(scene.act, []);
      }
      grouped.get(scene.act).push(scene);
    });
    return grouped;
  }, [scenes]);

  const handlePrevious = useCallback(() => {
    if (isFirstScene) return;

    const prevScene = scenes[currentGlobalIndex - 1];
    if (prevScene) {
      // If different act, change act first
      if (prevScene.act !== selectedAct) {
        handleActChange(prevScene.act);
      }
      // Find the scene index within that act using memoized scenes
      const actScenes = scenesByAct.get(prevScene.act) || [];
      const sceneIndex = actScenes.findIndex(
        (s: any) => s.scene === prevScene.scene,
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
    scenesByAct,
  ]);

  const handleNext = useCallback(() => {
    if (isLastScene) return;

    const nextScene = scenes[currentGlobalIndex + 1];
    if (nextScene) {
      // If different act, change act first
      if (nextScene.act !== selectedAct) {
        handleActChange(nextScene.act);
      }
      // Find the scene index within that act using memoized scenes
      const actScenes = scenesByAct.get(nextScene.act) || [];
      const sceneIndex = actScenes.findIndex(
        (s: any) => s.scene === nextScene.scene,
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
    scenesByAct,
  ]);

  // Handle swipe gestures for scene navigation
  const panGesture = useMemo(
    () =>
      Gesture.Pan()
        .activeOffsetX([-10, 10])
        .failOffsetY([-50, 50])
        .onEnd((event) => {
          "worklet";
          const { translationX, velocityX } = event;
          const swipeThreshold = 80;
          const velocityThreshold = 300;

          // Right swipe (previous scene)
          if (
            (translationX > swipeThreshold || velocityX > velocityThreshold) &&
            !isFirstScene
          ) {
            // Use runOnJS for React state updates
            runOnJS(handlePrevious)();
          }
          // Left swipe (next scene)
          else if (
            (translationX < -swipeThreshold ||
              velocityX < -velocityThreshold) &&
            !isLastScene
          ) {
            // Use runOnJS for React state updates
            runOnJS(handleNext)();
          }
        }),
    [handlePrevious, handleNext, isFirstScene, isLastScene],
  );

  if (loading) {
    return (
      <Surface style={{ flex: 1 }}>
        <PlayAppBar
          title={play.title}
          variant="loading"
          onLayout={onAppBarLayout}
          onSettings={() => {}}
        />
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
      <PlayAppBar
        title={play.title}
        variant="navigation"
        onLayout={onAppBarLayout}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onSettings={() => {}}
        isPreviousDisabled={isFirstScene}
        isNextDisabled={isLastScene}
      />

      {selectedAct && currentActScenes.length > 0 ? (
        <GestureDetector gesture={panGesture}>
          <Animated.ScrollView
            ref={scrollViewRef}
            style={{
              flex: 1,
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
                {verses.length > 0 && (
                  <View style={{ marginBottom: 0 }}>
                    <CharacterAvatars
                      playKey={play.play_key}
                      verses={verses}
                      onCharacterPress={handleCharacterPress}
                    />
                  </View>
                )}

                <SceneSummary scene={currentActScenes[selectedScene]} />

                <Divider style={{ marginBottom: 16 }} />

                <VerseList loading={false} verses={verses} />

                <BottomSceneNavigation
                  scenes={scenes}
                  selectedAct={selectedAct}
                  selectedScene={selectedScene}
                  onActChange={handleActChange}
                  onSceneChange={handleSceneChange}
                  onScrollToTop={scrollToTop}
                />
              </>
            )}
          </Animated.ScrollView>
        </GestureDetector>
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
      <CharacterBottomSheet
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        selectedCharacter={selectedCharacter}
        onClose={handleCloseBottomSheet}
        onChange={handleBottomSheetChange}
      />
    </Surface>
  );
}
