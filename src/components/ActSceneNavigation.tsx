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
}

const NavScroll: React.FC<NavScrollProps> = ({
  title,
  numbers,
  selectedValue,
  onChange,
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
    <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ flex: 1 }}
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
            alignItems: title === "acte" ? "flex-end" : "center",
            justifyContent: title === "acte" ? "flex-end" : "flex-start",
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
  selectedAct: number | null;
  selectedScene: number;
  onActChange: (act: number) => void;
  onSceneChange: (sceneIndex: number) => void;
}

const ActSceneNavigation: React.FC<ActSceneNavigationProps> = ({
  scenes,
  selectedAct,
  selectedScene,
  onActChange,
  onSceneChange,
}) => {
  const theme = useTheme();
  const screenWidth = Dimensions.get("window").width;

  const getActNumbers = () => {
    return Array.from(new Set(scenes.map((scene) => scene.act))).sort(
      (a, b) => a - b,
    );
  };

  const currentActScenes = selectedAct
    ? scenes.filter((scene) => scene.act === selectedAct)
    : [];

  const getSceneNumbers = () => {
    return currentActScenes.map((scene) => scene.scene);
  };

  const handleSceneChange = (sceneNumber: number) => {
    const sceneIndex = currentActScenes.findIndex(
      (scene) => scene.scene === sceneNumber,
    );
    if (sceneIndex !== -1) {
      onSceneChange(sceneIndex);
    }
  };

  const getSelectedSceneNumber = () => {
    return currentActScenes[selectedScene]?.scene || null;
  };

  return (
    <View
      style={{
        backgroundColor: theme.colors.surface,
        padding: 8,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <View
          style={{
            width: screenWidth * 0.4,
            paddingLeft: 16,
          }}
        >
          <NavScroll
            title="acte"
            numbers={getActNumbers()}
            selectedValue={selectedAct}
            onChange={onActChange}
          />
        </View>

        {/* Theater Masks Divider */}
        <Text
          style={{
            fontSize: 16,
            marginHorizontal: 16,
            opacity: 0.6,
          }}
        >
          🎭
        </Text>

        {/* Scenes Section - Rest of the width */}
        {selectedAct && currentActScenes.length > 0 && (
          <View style={{ flex: 1 }}>
            <NavScroll
              title="scene"
              numbers={getSceneNumbers()}
              selectedValue={getSelectedSceneNumber()}
              onChange={handleSceneChange}
            />
          </View>
        )}
        <View style={{ width: 12 }} />
      </View>
    </View>
  );
};

export default ActSceneNavigation;
