import React, {
  useCallback,
  useMemo,
  useRef,
  useState,
  useEffect,
} from "react";
import {
  View,
  ScrollView,
  AccessibilityInfo,
  TouchableOpacity,
} from "react-native";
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
import SceneHeader from "../components/SceneHeader";
import { Ionicons } from "@expo/vector-icons";
import { toRoman } from "../utils/romanNumerals";

type RootStackParamList = {
  Home: undefined;
  PlayInfo: { play: Play };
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

  const [appBarHeight, setAppBarHeight] = useState(48);
  const [highlightedVerseId, setHighlightedVerseId] = useState<
    number | undefined
  >();
  const [hasNavigated, setHasNavigated] = useState(false);
  const [allOriginalExpanded, setAllOriginalExpanded] = useState(false);
  const [textDisplayMode, setTextDisplayMode] =
    useState<TextDisplayMode>("both");
  const [isFullscreen, setIsFullscreen] = useState(false);
  // const navigationKeyRef = useRef<string>("");
  const isMountedRef = useRef(true);

  // Show content when we have basic scene data, let components handle their own loading
  const showContent = !loading && currentScene;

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

  // Handle toggle fullscreen mode
  const toggleFullscreen = useCallback(() => {
    setIsFullscreen((prev) => !prev);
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
      setHasNavigated(true);
      scrollToTop();
    }
  }, [loading, verses.length, targetAct, targetScene, scrollToTop]);

  // Handle verse scrolling separately
  useEffect(() => {
    if (targetVerse && verses.length > 0 && hasNavigated) {
      setTimeout(() => {
        verseListRef.current?.scrollToVerse(targetVerse);
        setHighlightedVerseId(targetVerse);

        // Remove highlight after 5 seconds
        setTimeout(() => {
          setHighlightedVerseId(undefined);
        }, 5000);
      }, 100);
    }
  }, [targetVerse, verses.length, hasNavigated]);

  // Handle scene navigation with scroll
  const handleSceneNavigation = useCallback(
    async (act: number, scene: number) => {
      await navigateToScene(act, scene);
      scrollToTop();

      // Announce scene change for screen readers
      const announcement = `Acte ${act}, Scène ${scene}`;
      AccessibilityInfo.announceForAccessibility(announcement);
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
      {!isFullscreen && (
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
        />
      )}

      {showContent ? (
        isFullscreen ? (
          // Fullscreen mode - SceneHeader, VerseList and navigation
          <GestureDetector gesture={panGesture}>
            <ScrollView
              ref={scrollViewRef}
              style={{ flex: 1 }}
              contentContainerStyle={{
                padding: 16,
                paddingTop: insets.top + 16,
                paddingBottom: 32,
                alignItems: "center",
              }}
              showsVerticalScrollIndicator={true}
            >
              <View style={{ maxWidth: 800, width: "100%" }}>
                <SceneHeader
                  act={currentScene?.act || 1}
                  scene={currentScene?.scene || 1}
                  allOriginalExpanded={allOriginalExpanded}
                  onToggleAllOriginal={toggleAllOriginalExpanded}
                  textDisplayMode={textDisplayMode}
                  onToggleTextMode={toggleTextDisplayMode}
                  isFullscreen={isFullscreen}
                  onToggleFullscreen={toggleFullscreen}
                />

                <VerseList
                  ref={verseListRef}
                  loading={verses.length === 0}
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
          // Normal mode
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
                <SceneHeader
                  act={currentScene?.act || 1}
                  scene={currentScene?.scene || 1}
                  allOriginalExpanded={allOriginalExpanded}
                  onToggleAllOriginal={toggleAllOriginalExpanded}
                  textDisplayMode={textDisplayMode}
                  onToggleTextMode={toggleTextDisplayMode}
                  isFullscreen={isFullscreen}
                  onToggleFullscreen={toggleFullscreen}
                />

                <SceneSummary scene={currentScene!} />

                <View style={{ marginBottom: 8 }}>
                  <CharacterAvatars
                    playKey={play.play_key}
                    verses={verses}
                    onCharacterPress={handleCharacterPress}
                    loading={verses.length === 0}
                  />
                </View>

                {/* <Divider style={{ marginBottom: 2, borderWidth: 2 }} /> */}

                <VerseList
                  ref={verseListRef}
                  loading={verses.length === 0}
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
        )
      ) : !loading && !currentScene ? (
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text variant="bodyMedium" style={{ opacity: 0.6 }}>
            Aucune scène disponible
          </Text>
        </View>
      ) : (
        <View style={{ flex: 1, marginTop: 48 }}>
          <View style={{ padding: 16, alignItems: "center" }}>
            <View style={{ maxWidth: 800, width: "100%" }}>
              <View style={{ marginBottom: 0 }}>
                <CharacterAvatars
                  playKey={play.play_key}
                  verses={[]}
                  onCharacterPress={handleCharacterPress}
                  loading={true}
                />
              </View>

              {/* SceneSummary placeholder - matches SceneSummary styles */}
              <View
                style={{
                  marginBottom: 16,
                  marginTop: 16,
                }}
              >
                {/* Title placeholder */}
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: 4,
                  }}
                >
                  <View
                    style={{
                      height: 18,
                      width: 80,
                      backgroundColor: "transparent",
                      paddingBottom: 4,
                    }}
                  />
                </View>
                {/* Summary text placeholder */}
                <View
                  style={{
                    height: 60,
                    backgroundColor: "transparent",
                  }}
                />
              </View>

              <Divider style={{ marginBottom: 16 }} />

              {/* VerseList placeholder */}
              <View style={{ minHeight: 300 }}>
                {/* Placeholder for 3-4 verse items */}
                {[1, 2, 3, 4].map((index) => (
                  <View
                    key={`verse-placeholder-${index}`}
                    style={{
                      marginBottom: 16,
                      paddingVertical: 8,
                    }}
                  >
                    <View
                      style={{
                        height: 20,
                        width: "60%",
                        backgroundColor: "transparent",
                        marginBottom: 8,
                      }}
                    />
                    <View
                      style={{
                        height: 16,
                        width: "80%",
                        backgroundColor: "transparent",
                        marginBottom: 4,
                      }}
                    />
                    <View
                      style={{
                        height: 16,
                        width: "70%",
                        backgroundColor: "transparent",
                      }}
                    />
                  </View>
                ))}
              </View>

              {/* BottomSceneNavigation placeholder */}
              <View style={{ height: 60, marginTop: 16 }} />
            </View>
          </View>
        </View>
      )}

      {!isFullscreen && (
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
      )}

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
