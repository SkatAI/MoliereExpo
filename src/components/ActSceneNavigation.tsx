import React, { useState, useEffect, useRef, useCallback } from "react";
import { ScrollView, View, TouchableOpacity } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { Scene } from "../types";
import { toRoman } from "../utils/romanNumerals";

interface NavScrollProps {
  title: "acte" | "scene";
  numbers: number[];
  selectedValue: number | null;
  onChange: (value: number) => void;
  align?: "left" | "right";
  featuredScenes?: number[]; // Scene numbers that are featured
}

const NavScroll: React.FC<NavScrollProps> = ({
  title,
  numbers,
  selectedValue,
  onChange,
  align = "left",
  featuredScenes = [],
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
          {displayNumbers.map((number) => {
            const isSelected = selectedValue === number;
            const isFeatured =
              title === "scene" && featuredScenes.includes(number);

            return (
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
                accessibilityRole="button"
                accessibilityLabel={
                  title === "acte"
                    ? `Acte ${formatNumber(number)}`
                    : `Scène ${number}${isFeatured ? ", scène importante" : ""}`
                }
                accessibilityState={{ selected: isSelected }}
                accessibilityHint={
                  title === "acte"
                    ? "Appuyer pour naviguer vers cet acte"
                    : "Appuyer pour naviguer vers cette scène"
                }
              >
                <View style={{ alignItems: "center", position: "relative" }}>
                  {isFeatured && (
                    <Text
                      style={{
                        position: "absolute",
                        top: -10,
                        fontSize: 16,
                        lineHeight: 16,
                        color: theme.colors.primary,
                        opacity: 0.5,
                      }}
                    >
                      •
                    </Text>
                  )}
                  <Text
                    style={{
                      fontSize: title === "acte" ? 18 : 16,
                      fontWeight: isSelected ? "bold" : "normal",
                      color: isSelected
                        ? theme.colors.primary
                        : theme.colors.onSurfaceVariant,
                      borderBottomWidth: isSelected ? 2 : 0,
                      borderBottomColor: theme.colors.primary,
                      opacity: isFeatured ? 1 : 0.85,
                    }}
                  >
                    {formatNumber(number)}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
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
  const theme = useTheme();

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

  // Get featured scenes for current act
  const featuredScenesInCurrentAct = React.useMemo(() => {
    if (!currentScene) return [];
    return scenes
      .filter((scene) => scene.act === currentScene.act && scene.featured)
      .map((scene) => scene.scene);
  }, [scenes, currentScene]);

  const handleActChange = (act: number) => {
    // When changing act, go to first scene of that act
    const firstSceneOfAct = scenes.find((scene) => scene.act === act);
    if (firstSceneOfAct) {
      onSceneChange(act, firstSceneOfAct.scene);
    }
  };

  const handleSceneChange = (sceneNumber: number) => {
    if (currentScene) {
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
          position: "relative",
          flexDirection: "row",
          alignItems: "center",
          maxWidth: 800,
          width: "100%",
          alignSelf: "center",
        }}
      >
        {/* Act Navigation - Right aligned in left half */}
        <View
          style={{
            width: "50%",
            paddingRight: 30,
            flexDirection: "row",
            justifyContent: "flex-end",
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

        {/* Scenes Section - Left aligned in right half */}
        <View
          style={{
            width: "50%",
            paddingLeft: 30,
            flexDirection: "row",
            justifyContent: "flex-start",
          }}
        >
          {currentScene && currentActScenes.length > 0 && (
            <NavScroll
              title="scene"
              numbers={currentActScenes}
              selectedValue={currentScene.scene}
              onChange={handleSceneChange}
              align="left"
              featuredScenes={featuredScenesInCurrentAct}
            />
          )}
        </View>

        {/* Theater Masks Divider - Absolutely centered */}
        <View
          style={{
            position: "absolute",
            left: "50%",
            transform: [{ translateX: -12 }],
            zIndex: 10,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              opacity: 0.6,
            }}
          >
            🎭
          </Text>
        </View>
      </View>
    </View>
  );
};

export default ActSceneNavigation;
