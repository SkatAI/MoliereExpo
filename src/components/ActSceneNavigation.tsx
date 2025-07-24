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

  const currentIndex = selectedValue ? numbers.indexOf(selectedValue) : -1;
  const isLeftDisabled = currentIndex <= 0;
  const isRightDisabled = currentIndex >= numbers.length - 1;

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

  const handleLeftPress = () => {
    if (!isLeftDisabled && currentIndex > 0) {
      const prevValue = numbers[currentIndex - 1];
      onChange(prevValue);

      const scrollX = getScrollPositionForIndex(currentIndex - 1);
      scrollViewRef.current?.scrollTo({
        x: scrollX,
        animated: true,
      });
    }
  };

  const handleRightPress = () => {
    if (!isRightDisabled && currentIndex < numbers.length - 1) {
      const nextValue = numbers[currentIndex + 1];
      onChange(nextValue);

      const scrollX = getScrollPositionForIndex(currentIndex + 1);
      scrollViewRef.current?.scrollTo({
        x: scrollX,
        animated: true,
      });
    }
  };

  // Show all numbers in ScrollView to enable scrolling
  const displayNumbers = numbers;

  // Get opacity for each number based on visual window (5 for scenes, 3 for acts)
  const getNumberOpacity = (number: number) => {
    // For acts, apply fading when overflowing and more than 3 items
    if (title === "acte" && isOverflowing && numbers.length > 3) {
      const selectedIndex = selectedValue ? numbers.indexOf(selectedValue) : 0;
      const numberIndex = numbers.indexOf(number);
      const stronglyFaded = 0.5;
      const lightlyFaded = 0.8;

      // Calculate the 3-number window around the selected act
      let windowStart, windowEnd;

      // Edge case: selected is first (window shows first 3)
      if (selectedIndex <= 0) {
        windowStart = 0;
        windowEnd = 2;
      }
      // Edge case: selected is last (window shows last 3)
      else if (selectedIndex >= numbers.length - 1) {
        windowStart = numbers.length - 3;
        windowEnd = numbers.length - 1;
      }
      // Normal case: center the selected act (1 before, selected, 1 after)
      else {
        windowStart = selectedIndex - 1;
        windowEnd = selectedIndex + 1;
      }

      // Numbers outside the 3-number window are strongly faded
      if (numberIndex < windowStart || numberIndex > windowEnd) {
        return stronglyFaded;
      }

      // Within the window, apply edge fading
      const windowPosition = numberIndex - windowStart;

      // Edge case fading within the 3-number window
      if (selectedIndex <= 0) {
        // Fade rightmost position
        if (windowPosition === 2) return lightlyFaded;
      } else if (selectedIndex >= numbers.length - 1) {
        // Fade leftmost position
        if (windowPosition === 0) return lightlyFaded;
      } else {
        // Normal centered case - fade outer positions
        if (windowPosition === 0 || windowPosition === 2) return lightlyFaded;
      }

      return 1;
    }

    // For scenes, apply fading when more than 5 items
    if (title === "scene" && numbers.length > 5) {
      const selectedIndex = selectedValue ? numbers.indexOf(selectedValue) : 0;
      const numberIndex = numbers.indexOf(number);
      const stronglyFaded = 0.5;
      const lightlyFaded = 0.8;

      // Calculate the 5-number window around the selected scene
      let windowStart, windowEnd;

      // Edge case: selected is 1 or 2 (window shows first 5)
      if (selectedIndex <= 1) {
        windowStart = 0;
        windowEnd = 4;
      }
      // Edge case: selected is N or N-1 (window shows last 5)
      else if (selectedIndex >= numbers.length - 2) {
        windowStart = numbers.length - 5;
        windowEnd = numbers.length - 1;
      }
      // Normal case: center the selected scene (2 before, selected, 2 after)
      else {
        windowStart = selectedIndex - 2;
        windowEnd = selectedIndex + 2;
      }

      // Numbers outside the 5-number window are hidden/very faded
      if (numberIndex < windowStart || numberIndex > windowEnd) {
        return stronglyFaded;
      }

      // Within the window, apply edge fading
      const windowPosition = numberIndex - windowStart;

      // Edge case fading within the 5-number window
      if (selectedIndex <= 1) {
        // Fade rightmost positions
        if (windowPosition === 4) return lightlyFaded;
        if (windowPosition === 3 && numbers.length > 6) return lightlyFaded;
      } else if (selectedIndex >= numbers.length - 2) {
        // Fade leftmost positions
        if (windowPosition === 0) return lightlyFaded;
        if (windowPosition === 1 && numbers.length > 6) return lightlyFaded;
      } else {
        // Normal centered case - fade outer positions
        if (windowPosition === 0 || windowPosition === 4) return lightlyFaded;
      }

      return 1;
    }

    // Default: no fading
    return 1;
  };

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
      <Text
        variant="titleMedium"
        style={{ marginBottom: 8, marginTop: 8, marginRight: 4 }}
      >
        {title === "acte" ? "Acte" : "Scène"} :
      </Text>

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
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          {displayNumbers.map((number) => (
            <TouchableOpacity
              key={number}
              onPress={() => onChange(number)}
              style={{ marginHorizontal: 4 }}
            >
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: selectedValue === number ? "bold" : "normal",
                  color:
                    selectedValue === number
                      ? theme.colors.primary
                      : theme.colors.onSurfaceVariant,
                  borderBottomWidth: selectedValue === number ? 2 : 0,
                  borderBottomColor: theme.colors.primary,
                  opacity: getNumberOpacity(number),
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
        <View style={{ width: 16 }} />
        <View style={{ width: screenWidth * 0.35, paddingRight: 8 }}>
          <NavScroll
            title="acte"
            numbers={getActNumbers()}
            selectedValue={selectedAct}
            onChange={onActChange}
          />
        </View>

        <View style={{ width: 16 }} />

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
