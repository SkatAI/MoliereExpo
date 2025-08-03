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
import { Play, Character, TextDisplayMode } from "../types";
import BottomBar from "../components/BottomBar";
import CharacterBottomSheet from "../components/CharacterBottomSheet";
import PlayAppBar from "../components/PlayAppBar";
import { usePlayNavigation } from "../hooks/usePlayNavigation";
import { useSceneManager } from "../hooks/useSceneManager";
import ActSceneNavigation from "../components/ActSceneNavigation";
import CharacterAvatars from "../components/CharacterAvatars";
import VerseList, { VerseListRef } from "../components/VerseList";
import BottomSceneNavigation from "../components/BottomSceneNavigation";
import SceneSummary from "../components/SceneSummary";

type RootStackParamList = {
  Home: undefined;
  PlayInfo: { play: Play };
  Characters: { play: Play };
  Scenes: { play: Play };
};

type ScenesPageProps = StackScreenProps<RootStackParamList, "Scenes">;

export default function ScenesPage({ navigation, route }: ScenesPageProps) {
  const componentId = useRef(Math.random().toString(36).substr(2, 9));
  const { play } = route.params;
  const targetAct = (route.params as any)?.targetAct;
  const targetScene = (route.params as any)?.targetScene;
  const targetVerse = (route.params as any)?.targetVerse;

  console.log(
    "📖 [ScenesPage] Component mounted/rendered - ID:",
    componentId.current,
  );
  console.log("📖 [ScenesPage] Route params:", {
    playKey: play.play_key,
    targetAct,
    targetScene,
    targetVerse,
  });

  const { handleTabChange, handleHomePress } = usePlayNavigation(play);
  const insets = useSafeAreaInsets();
  const theme = useTheme();

  // Bottom sheet state
  const bottomSheetRef = useRef<BottomSheet>(null);
  const scrollViewRef = useRef<ScrollView>(null);
  const verseListRef = useRef<VerseListRef>(null);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(
    null,
  );
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);
  const snapPoints = useMemo(() => ["40%"], []);

  // Use the new scene manager hook
  console.log("📖 [ScenesPage] Calling useSceneManager");
  const {
    scenes,
    currentScene,
    verses,
    loading,
    isFirstScene,
    isLastScene,
    progress,
    navigateToScene,
    navigateToPrevious,
    navigateToNext,
  } = useSceneManager(play.play_key, {
    initialAct: targetAct,
    initialScene: targetScene,
  });

  console.log("📖 [ScenesPage] useSceneManager returned:", {
    scenesCount: scenes.length,
    currentScene: currentScene
      ? `Act ${currentScene.act} Scene ${currentScene.scene}`
      : "null",
    versesCount: verses.length,
    loading,
    isFirstScene,
    isLastScene,
    progress,
  });

  const [appBarHeight, setAppBarHeight] = useState(48);
  const [highlightedVerseId, setHighlightedVerseId] = useState<
    number | undefined
  >();
  const [hasNavigated, setHasNavigated] = useState(false);
  const [allOriginalExpanded, setAllOriginalExpanded] = useState(false);
  const [textDisplayMode, setTextDisplayMode] =
    useState<TextDisplayMode>("both");
  // const navigationKeyRef = useRef<string>("");
  const isMountedRef = useRef(true);

  // Handle character press
  const handleCharacterPress = useCallback(
    (character: Character) => {
      if (selectedCharacter?.slug === character.slug && isBottomSheetOpen) {
        bottomSheetRef.current?.close();
      } else {
        setSelectedCharacter(character);
        bottomSheetRef.current?.snapToIndex(0);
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

  // Handle toggle all original text
  const toggleAllOriginalExpanded = useCallback(() => {
    setAllOriginalExpanded((prev) => !prev);
  }, []);

  // Handle toggle text display mode
  const toggleTextDisplayMode = useCallback(() => {
    setTextDisplayMode((prev) => {
      switch (prev) {
        case "both":
          return "modern";
        case "modern":
          return "original";
        case "original":
          return "both";
      }
    });
  }, []);

  // Handle scroll to top when changing scenes
  const scrollToTop = useCallback(() => {
    scrollViewRef.current?.scrollTo({ y: 0, animated: true });
  }, []);

  const onAppBarLayout = useCallback((e: any) => {
    setAppBarHeight(e.nativeEvent.layout.height);
  }, []);

  // Cleanup for BottomSheet ref and unmount tracking
  useEffect(() => {
    isMountedRef.current = true;
    const currentBottomSheet = bottomSheetRef.current;
    return () => {
      isMountedRef.current = false;
      currentBottomSheet?.close();
    };
  }, []);

  // Set hasNavigated when verses are loaded (for deeplink scrolling)
  useEffect(() => {
    if (!loading && verses.length > 0 && targetAct && targetScene) {
      console.log("📖 [ScenesPage] Verses loaded for deeplink navigation");
      setHasNavigated(true);
      scrollToTop();
    }
  }, [loading, verses.length, targetAct, targetScene, scrollToTop]);

  // Handle verse scrolling separately
  useEffect(() => {
    console.log("📖 [ScenesPage] Verse scrolling useEffect triggered");
    console.log(
      "📖 [ScenesPage] targetVerse:",
      targetVerse,
      "verses.length:",
      verses.length,
      "hasNavigated:",
      hasNavigated,
    );

    if (targetVerse && verses.length > 0 && hasNavigated) {
      console.log("📖 [ScenesPage] Scrolling to verse:", targetVerse);
      setTimeout(() => {
        verseListRef.current?.scrollToVerse(targetVerse);
        setHighlightedVerseId(targetVerse);

        // Remove highlight after 5 seconds
        setTimeout(() => {
          console.log("📖 [ScenesPage] Removing verse highlight");
          setHighlightedVerseId(undefined);
        }, 5000);
      }, 100);
    }
  }, [targetVerse, verses.length, hasNavigated]);

  // Handle scene navigation with scroll
  const handleSceneNavigation = useCallback(
    async (act: number, scene: number) => {
      console.log(
        "📖 [ScenesPage] handleSceneNavigation called - act:",
        act,
        "scene:",
        scene,
      );
      await navigateToScene(act, scene);
      scrollToTop();
    },
    [navigateToScene, scrollToTop],
  );

  // Pan gesture for swipe navigation
  const panGesture = useMemo(() => {
    return Gesture.Pan()
      .onEnd((event) => {
        const { translationX, velocityX } = event;
        const threshold = 50;
        const velocityThreshold = 500;

        if (
          Math.abs(translationX) > threshold ||
          Math.abs(velocityX) > velocityThreshold
        ) {
          if (translationX > 0 || velocityX > 0) {
            if (!isFirstScene) {
              navigateToPrevious();
              scrollToTop();
            }
          } else {
            if (!isLastScene) {
              navigateToNext();
              scrollToTop();
            }
          }
        }
      })
      .runOnJS(true);
  }, [
    isFirstScene,
    isLastScene,
    navigateToPrevious,
    navigateToNext,
    scrollToTop,
  ]);

  if (loading) {
    return (
      <Surface style={{ flex: 1 }}>
        <PlayAppBar
          title={play.title}
          variant="loading"
          onBack={() => navigation.goBack()}
          onLayout={onAppBarLayout}
          onSettings={() => {}}
          allOriginalExpanded={allOriginalExpanded}
          onToggleAllOriginal={toggleAllOriginalExpanded}
          textDisplayMode={textDisplayMode}
          onToggleTextMode={toggleTextDisplayMode}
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
        onBack={() => navigation.goBack()}
        onLayout={onAppBarLayout}
        onPrevious={navigateToPrevious}
        onNext={navigateToNext}
        onSettings={() => {}}
        isPreviousDisabled={isFirstScene}
        isNextDisabled={isLastScene}
        allOriginalExpanded={allOriginalExpanded}
        onToggleAllOriginal={toggleAllOriginalExpanded}
        textDisplayMode={textDisplayMode}
        onToggleTextMode={toggleTextDisplayMode}
      />

      {currentScene ? (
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
              alignItems: "center",
            }}
            showsVerticalScrollIndicator={true}
          >
            <View style={{ maxWidth: 800, width: "100%" }}>
              {verses.length > 0 && (
                <View style={{ marginBottom: 0 }}>
                  <CharacterAvatars
                    playKey={play.play_key}
                    verses={verses}
                    onCharacterPress={handleCharacterPress}
                  />
                </View>
              )}

              <SceneSummary scene={currentScene} />

              <Divider style={{ marginBottom: 16 }} />

              <VerseList
                ref={verseListRef}
                loading={false}
                verses={verses}
                highlightedVerseId={highlightedVerseId}
                parentScrollViewRef={scrollViewRef}
                allOriginalExpanded={allOriginalExpanded}
                onToggleAllOriginal={toggleAllOriginalExpanded}
                textDisplayMode={textDisplayMode}
              />

              <BottomSceneNavigation
                onPrevious={navigateToPrevious}
                onNext={navigateToNext}
                isFirstScene={isFirstScene}
                isLastScene={isLastScene}
              />
            </View>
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
          currentScene={currentScene}
          onSceneChange={handleSceneNavigation}
        />
        <ProgressBar
          progress={progress}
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
