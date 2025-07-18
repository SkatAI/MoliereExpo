import React, { useState, useRef } from "react";
import { ScrollView, View, Animated } from "react-native";
import { Surface, Text, Appbar, ActivityIndicator } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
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

  const scrollY = useRef(new Animated.Value(0)).current;
  const lastScrollY = useRef(0);
  const [isNavigationVisible, setIsNavigationVisible] = useState(true);
  const [navHeight, setNavHeight] = useState(0);
  const [appBarHeight, setAppBarHeight] = useState(48);
  const translateY = useRef(new Animated.Value(0)).current;
  const contentPadding = useRef(new Animated.Value(48)).current;

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    {
      useNativeDriver: false,
      listener: (event: any) => {
        const currentScrollY = event.nativeEvent.contentOffset.y;

        // Always show navigation when at the top
        if (currentScrollY <= 0) {
          setIsNavigationVisible(true);
          Animated.parallel([
            Animated.timing(translateY, {
              toValue: 0,
              duration: 300,
              useNativeDriver: true,
            }),
            Animated.timing(contentPadding, {
              toValue: appBarHeight + navHeight + 16,
              duration: 300,
              useNativeDriver: false,
            }),
          ]).start();
          lastScrollY.current = 0;
          return;
        }

        const scrollDelta = currentScrollY - lastScrollY.current;

        // Hide navigation when scrolling DOWN (positive delta)
        if (scrollDelta > 25 && isNavigationVisible) {
          setIsNavigationVisible(false);
          Animated.parallel([
            Animated.timing(translateY, {
              toValue: -navHeight,
              duration: 300,
              useNativeDriver: true,
            }),
            Animated.timing(contentPadding, {
              toValue: appBarHeight + 16,
              duration: 300,
              useNativeDriver: false,
            }),
          ]).start();
        }
        // Show navigation when scrolling UP (negative delta)
        else if (scrollDelta < -25 && !isNavigationVisible) {
          setIsNavigationVisible(true);
          Animated.parallel([
            Animated.timing(translateY, {
              toValue: 0,
              duration: 300,
              useNativeDriver: true,
            }),
            Animated.timing(contentPadding, {
              toValue: appBarHeight + navHeight + 16,
              duration: 300,
              useNativeDriver: false,
            }),
          ]).start();
        }

        lastScrollY.current = currentScrollY;
      },
    },
  );

  if (loading) {
    return (
      <Surface style={{ flex: 1 }}>
        <Appbar.Header
          onLayout={e => {
            const height = e.nativeEvent.layout.height;
            setAppBarHeight(height);
          }}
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
        onLayout={e => {
          const height = e.nativeEvent.layout.height;
          setAppBarHeight(height);
        }}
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
            marginTop: contentPadding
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
        onLayout={e => {
          const height = e.nativeEvent.layout.height;
          setNavHeight(height);
        }}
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
