import React, { useState, useEffect, useRef, useCallback } from "react";
import { ScrollView, View, TouchableOpacity, Dimensions } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { Scene } from "../types";
import { toRoman } from "../utils/romanNumerals";

interface NavScrollProps {
  title: "acte" | "scene";
  numbers: number[];
  selectedValue: number | null;
  onChange: (value: number) => void;
  align?: "left" | "right";
}

const NavScroll: React.FC<NavScrollProps> = ({
  title,
  numbers,
  selectedValue,
  onChange,
  align = "left",
}) => {
  const theme = useTheme();
  const scrollViewRef = useRef<ScrollView>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [containerWidth, setContainerWidth] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);

  const formatNumber = (num: number) => {
    if (title === "acte") {
      return toRoman(num);
    } else {
      return num.toString().padStart(2, "0");
    }
  };

  useEffect(() => {
    const overflow = contentWidth > containerWidth;
    setIsOverflowing(overflow);
  }, [contentWidth, containerWidth, title, numbers]);

  const getScrollPositionForIndex = useCallback(
    (index: number) => {
      if (containerWidth === 0 || contentWidth === 0) return 0;

      // Estimate item width (each number + margins)
      const estimatedItemWidth = contentWidth / numbers.length;

      // Calculate position to center the item
      const itemCenterX = index * estimatedItemWidth + estimatedItemWidth / 2;
      const desiredScrollX = itemCenterX - containerWidth / 2;

      // Handle edge cases
      const maxScrollX = Math.max(0, contentWidth - containerWidth);

      // Clamp scroll position to valid range
      return Math.max(0, Math.min(desiredScrollX, maxScrollX));
    },
    [containerWidth, contentWidth, numbers.length],
  );

  // Show all numbers in ScrollView to enable scrolling
  const displayNumbers = numbers;

  // Auto-scroll to center the selected item
  useEffect(() => {
    if (
      selectedValue &&
      scrollViewRef.current &&
      ((title === "scene" && numbers.length > 5) ||
        (title === "acte" && isOverflowing && numbers.length > 3))
    ) {
      const selectedIndex = numbers.indexOf(selectedValue);
      if (selectedIndex !== -1) {
        const scrollX = getScrollPositionForIndex(selectedIndex);
        scrollViewRef.current.scrollTo({
          x: scrollX,
          animated: true,
        });
      }
    }
  }, [selectedValue, numbers, title, isOverflowing, getScrollPositionForIndex]);

  return (
    <View
      style={{
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: align === "right" ? "flex-end" : "flex-start",
      }}
    >
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ flexGrow: 0 }}
        contentContainerStyle={{
          flexGrow: align === "right" ? 1 : 0,
          justifyContent: align === "right" ? "flex-end" : "flex-start",
        }}
        onLayout={(event) => {
          setContainerWidth(event.nativeEvent.layout.width);
        }}
        onContentSizeChange={(contentWidth, contentHeight) => {
          setContentWidth(contentWidth);
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: align === "right" ? "flex-end" : "flex-start",
          }}
        >
          {displayNumbers.map((number) => (
            <TouchableOpacity
              key={number}
              onPress={() => onChange(number)}
              style={{
                marginHorizontal: 6,
                minHeight: 44,
                paddingVertical: 8,
                paddingHorizontal: 6,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontSize: title === "acte" ? 18 : 16,
                  fontWeight: selectedValue === number ? "bold" : "normal",
                  color:
                    selectedValue === number
                      ? theme.colors.primary
                      : theme.colors.onSurfaceVariant,
                  borderBottomWidth: selectedValue === number ? 2 : 0,
                  borderBottomColor: theme.colors.primary,
                  opacity: 1,
                }}
              >
                {formatNumber(number)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

interface ActSceneNavigationProps {
  scenes: Scene[];
  currentScene: Scene | null;
  onSceneChange: (act: number, scene: number) => void;
}

const ActSceneNavigation: React.FC<ActSceneNavigationProps> = ({
  scenes,
  currentScene,
  onSceneChange,
}) => {
  console.log("🎯 [ActSceneNavigation] Component rendered");
  console.log("🎯 [ActSceneNavigation] Props:", {
    scenesCount: scenes.length,
    currentScene: currentScene
      ? `Act ${currentScene.act} Scene ${currentScene.scene}`
      : "null",
  });

  const theme = useTheme();
  const screenWidth = Dimensions.get("window").width;

  // Get unique act numbers
  const actNumbers = React.useMemo(() => {
    return Array.from(new Set(scenes.map((scene) => scene.act))).sort(
      (a, b) => a - b,
    );
  }, [scenes]);

  // Get scenes for current act
  const currentActScenes = React.useMemo(() => {
    if (!currentScene) return [];
    return scenes
      .filter((scene) => scene.act === currentScene.act)
      .map((scene) => scene.scene)
      .sort((a, b) => a - b);
  }, [scenes, currentScene]);

  const handleActChange = (act: number) => {
    console.log("🎯 [ActSceneNavigation] handleActChange called - act:", act);
    // When changing act, go to first scene of that act
    const firstSceneOfAct = scenes.find((scene) => scene.act === act);
    if (firstSceneOfAct) {
      console.log(
        "🎯 [ActSceneNavigation] Found first scene of act:",
        firstSceneOfAct.scene,
      );
      onSceneChange(act, firstSceneOfAct.scene);
    }
  };

  const handleSceneChange = (sceneNumber: number) => {
    console.log(
      "🎯 [ActSceneNavigation] handleSceneChange called - scene:",
      sceneNumber,
    );
    if (currentScene) {
      console.log(
        "🎯 [ActSceneNavigation] Calling onSceneChange with act:",
        currentScene.act,
        "scene:",
        sceneNumber,
      );
      onSceneChange(currentScene.act, sceneNumber);
    }
  };

  return (
    <View
      style={{
        backgroundColor: theme.colors.surface,
        padding: 8,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          maxWidth: 800,
          width: "100%",
          alignSelf: "center",
        }}
      >
        {/* Left spacer */}
        <View style={{ flex: 1, minWidth: 20 }} />

        {/* Act Navigation - Right aligned */}
        <View
          style={{
            paddingRight: 8,
            maxWidth: screenWidth * 0.35,
          }}
        >
          <NavScroll
            title="acte"
            numbers={actNumbers}
            selectedValue={currentScene?.act || null}
            onChange={handleActChange}
            align="right"
          />
        </View>

        {/* Theater Masks Divider - Centered */}
        <View style={{ paddingHorizontal: 16 }}>
          <Text
            style={{
              fontSize: 16,
              opacity: 0.6,
            }}
          >
            🎭
          </Text>
        </View>

        {/* Scenes Section - Left aligned */}
        <View style={{ paddingLeft: 8, maxWidth: screenWidth * 0.35 }}>
          {currentScene && currentActScenes.length > 0 && (
            <NavScroll
              title="scene"
              numbers={currentActScenes}
              selectedValue={currentScene.scene}
              onChange={handleSceneChange}
              align="left"
            />
          )}
        </View>

        {/* Right spacer */}
        <View style={{ flex: 1, minWidth: 20 }} />
      </View>
    </View>
  );
};

export default ActSceneNavigation;
