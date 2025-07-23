import React, { useState, useEffect, useRef } from "react";
import { ScrollView, View, TouchableOpacity, Dimensions } from "react-native";
import { Text, useTheme, IconButton } from "react-native-paper";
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
    console.log(`${title} overflow:`, {
      isOverflowing: overflow,
      contentWidth,
      containerWidth,
      numbers: numbers.length,
    });
  }, [contentWidth, containerWidth, title, numbers]);

  const currentIndex = selectedValue ? numbers.indexOf(selectedValue) : -1;
  const isLeftDisabled = currentIndex <= 0;
  const isRightDisabled = currentIndex >= numbers.length - 1;

  const getScrollPositionForIndex = (index: number) => {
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
  };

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

  return (
    <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
      <Text
        variant="titleMedium"
        style={{ marginBottom: 8, marginTop: 8, marginRight: 8 }}
      >
        {title === "acte" ? "Acte" : "Scène"} :
      </Text>

      {/* Left arrow - only show when overflowing */}
      {isOverflowing && (
        <IconButton
          icon="chevron-left"
          size={12}
          iconColor={
            isLeftDisabled
              ? theme.colors.outline
              : theme.colors.onSurfaceVariant
          }
          onPress={handleLeftPress}
          disabled={isLeftDisabled}
          style={{
            margin: 0,
            padding: 0,
            marginRight: 0,
            backgroundColor: "#F2F2F2",
            opacity: isLeftDisabled ? 0.3 : 1,
          }}
        />
      )}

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
          {numbers.map((number) => (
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
                  // paddingBottom: 2,
                }}
              >
                {formatNumber(number)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Right arrow - only show when overflowing */}
      {isOverflowing && (
        <IconButton
          icon="chevron-right"
          size={12}
          iconColor={
            isRightDisabled
              ? theme.colors.outline
              : theme.colors.onSurfaceVariant
          }
          onPress={handleRightPress}
          disabled={isRightDisabled}
          style={{
            margin: 0,
            padding: 0,
            marginLeft: 0,
            backgroundColor: "#F2F2F2",
            opacity: isRightDisabled ? 0.3 : 1,
          }}
        />
      )}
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
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.outline,
        backgroundColor: theme.colors.surface,
        padding: 8,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        {/* Acts Section - 30% of screen width */}
        <View style={{ width: screenWidth * 0.35, paddingRight: 8 }}>
          <NavScroll
            title="acte"
            numbers={getActNumbers()}
            selectedValue={selectedAct}
            onChange={onActChange}
          />
        </View>

        {/* Spacer */}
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
