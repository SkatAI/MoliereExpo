import React, {
  useCallback,
  useMemo,
  useRef,
  useState,
  useEffect,
} from "react";
import { View, ScrollView } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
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
import { useSceneNavigation } from "../hooks/useSceneNavigation";
import ActSceneNavigation from "../components/ActSceneNavigation";
import CharacterAvatars from "../components/CharacterAvatars";
import VerseList, { VerseListRef } from "../components/VerseList";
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
  const targetAct = (route.params as any)?.targetAct;
  const targetScene = (route.params as any)?.targetScene;
  const targetVerse = (route.params as any)?.targetVerse;
  const { handleTabChange, handleHomePress } = usePlayNavigation(play);
  const insets = useSafeAreaInsets();
  const theme = useTheme();


  console.log("targetAct", targetAct);
  console.log("targetScene", targetScene);
  console.log("targetVerse", targetVerse);

  // Bottom sheet state
  const bottomSheetRef = useRef<BottomSheet>(null);
  const scrollViewRef = useRef<ScrollView>(null);
  const verseListRef = useRef<VerseListRef>(null);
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

  const sceneNav = useSceneNavigation(
    scenes,
    selectedAct,
    selectedScene,
    handleActChange,
    handleSceneChange,
    scrollToTop,
  );

  const [appBarHeight, setAppBarHeight] = useState(48);
  const [lastNavigationKey, setLastNavigationKey] = useState<string>("");
  const [highlightedVerseId, setHighlightedVerseId] = useState<
    number | undefined
  >();

  const onAppBarLayout = useCallback((e: any) => {
    setAppBarHeight(e.nativeEvent.layout.height);
  }, []);

  // Cleanup for BottomSheet ref and async operations
  useEffect(() => {
    const currentBottomSheet = bottomSheetRef.current;
    return () => {
      // Close bottom sheet on unmount
      currentBottomSheet?.close();
    };
  }, []);

  // Generate unique key for this navigation
  const currentNavigationKey = `${targetAct || ""}-${targetScene || ""}-${targetVerse || ""}`;

  // Handle scene navigation (act/scene)
  useEffect(() => {
    if (
      targetAct &&
      targetScene &&
      sceneNav &&
      !loading &&
      currentNavigationKey !== lastNavigationKey
    ) {
      // Navigate to the specified act and scene
      sceneNav.goToScene(targetAct, targetScene);
      setLastNavigationKey(currentNavigationKey);
    }
  }, [
    targetAct,
    targetScene,
    sceneNav,
    loading,
    currentNavigationKey,
    lastNavigationKey,
  ]);

  // Handle verse scrolling (separate effect)
  useEffect(() => {
    if (
      targetVerse &&
      verses.length > 0 &&
      currentNavigationKey !== lastNavigationKey &&
      targetAct &&
      targetScene
    ) {
      // Wait for verses to render, then scroll to verse
      setTimeout(() => {
        verseListRef.current?.scrollToVerse(targetVerse);
        setHighlightedVerseId(targetVerse);

        // Remove highlight after 5 seconds
        setTimeout(() => {
          setHighlightedVerseId(undefined);
        }, 5000);
      }, 100);
    }
  }, [
    targetVerse,
    verses.length,
    currentNavigationKey,
    lastNavigationKey,
    targetAct,
    targetScene,
  ]);

  // Pan gesture for swipe navigation (only horizontal)
  const panGesture = useMemo(() => {
    return Gesture.Pan()
      .onEnd((event) => {
        const { translationX, velocityX } = event;
        const threshold = 50;
        const velocityThreshold = 500;

        // Only trigger on significant horizontal movement
        if (
          Math.abs(translationX) > threshold ||
          Math.abs(velocityX) > velocityThreshold
        ) {
          if (translationX > 0 || velocityX > 0) {
            // Swipe right - go to previous scene
            if (!sceneNav.isFirstScene) {
              sceneNav.goToPrevious();
            }
          } else {
            // Swipe left - go to next scene
            if (!sceneNav.isLastScene) {
              sceneNav.goToNext();
            }
          }
        }
      })
      .runOnJS(true);
  }, [sceneNav]);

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
        onPrevious={sceneNav.goToPrevious}
        onNext={sceneNav.goToNext}
        onSettings={() => {}}
        isPreviousDisabled={sceneNav.isFirstScene}
        isNextDisabled={sceneNav.isLastScene}
      />

      {selectedAct && currentActScenes.length > 0 ? (
        <GestureDetector gesture={panGesture}>
          <ScrollView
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

                <VerseList
                  ref={verseListRef}
                  loading={false}
                  verses={verses}
                  highlightedVerseId={highlightedVerseId}
                  parentScrollViewRef={scrollViewRef}
                />

                <BottomSceneNavigation
                  onPrevious={sceneNav.goToPrevious}
                  onNext={sceneNav.goToNext}
                  isFirstScene={sceneNav.isFirstScene}
                  isLastScene={sceneNav.isLastScene}
                />
              </>
            )}
          </ScrollView>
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

      <View
        style={{
          position: "absolute",
          top: appBarHeight + insets.top,
          left: 0,
          right: 0,
          zIndex: 100,
        }}
      >
        <ActSceneNavigation
          scenes={scenes}
          selectedAct={selectedAct}
          selectedScene={selectedScene}
          onActChange={(act) => sceneNav.goToScene(act)}
          onSceneChange={(sceneIndex) =>
            sceneNav.goToSceneIndex(selectedAct!, sceneIndex)
          }
        />
        <ProgressBar
          progress={sceneNav.progress}
          style={{
            backgroundColor: theme.colors.surfaceVariant,
          }}
          color={theme.colors.primary}
        />
      </View>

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
        play={play}
        onClose={handleCloseBottomSheet}
        onChange={handleBottomSheetChange}
      />
    </Surface>
  );
}
