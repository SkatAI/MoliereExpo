import React, { useState, useEffect, useCallback } from "react";
import { Text as RNText, View } from "react-native";
import { useTheme } from "react-native-paper";

interface AutoScalingTextProps {
  children: string;
  variant?: "titleLarge" | "titleMedium";
  style?: any;
  align?: "left" | "center" | "right";
}

// Font size steps for scaling down - moved outside component to avoid dependency issues
const FONT_SIZE_STEPS = [22, 20, 18, 16, 14];

export default function AutoScalingText({
  children,
  variant = "titleLarge",
  style,
  align = "center",
}: AutoScalingTextProps) {
  const theme = useTheme();
  const [fontSize, setFontSize] = useState<number>(22);
  const [containerWidth, setContainerWidth] = useState(0);
  const [hasScaled, setHasScaled] = useState(false);

  // Get initial font size from theme variant
  const getInitialFontSize = useCallback(() => {
    switch (variant) {
      case "titleLarge":
        return 22;
      case "titleMedium":
        return 18;
      default:
        return 22;
    }
  }, [variant]);

  // Reset when text changes
  useEffect(() => {
    setFontSize(getInitialFontSize());
    setHasScaled(false);
  }, [children, getInitialFontSize]);

  // Simple approach: estimate character width and scale accordingly
  useEffect(() => {
    if (containerWidth > 0 && !hasScaled) {
      const initialSize = getInitialFontSize();

      // Rough estimate: each character is about 0.6 * fontSize wide
      const estimatedTextWidth = children.length * (initialSize * 0.6);
      const availableWidth = containerWidth - 32; // Account for padding

      if (estimatedTextWidth > availableWidth) {
        // Find the largest font size that fits
        for (let i = FONT_SIZE_STEPS.length - 1; i >= 0; i--) {
          const testSize = FONT_SIZE_STEPS[i];
          const testWidth = children.length * (testSize * 0.6);

          if (testWidth <= availableWidth) {
            setFontSize(testSize);
            setHasScaled(true);
            break;
          }
        }
      }
    }
  }, [containerWidth, children, getInitialFontSize, hasScaled]);

  const handleLayout = useCallback((event: any) => {
    const { width } = event.nativeEvent.layout;
    if (width > 0) {
      setContainerWidth(width);
    }
  }, []);

  return (
    <View
      onLayout={handleLayout}
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems:
          align === "left"
            ? "flex-start"
            : align === "right"
              ? "flex-end"
              : "center",
      }}
    >
      <RNText
        style={[
          {
            fontSize,
            fontWeight: variant === "titleLarge" ? "400" : "500",
            color: theme.colors.onSurface,
            textAlign: align,
          },
          style,
        ]}
        adjustsFontSizeToFit={true}
        minimumFontScale={0.5}
        numberOfLines={1}
        ellipsizeMode="tail"
      >
        {children}
      </RNText>
    </View>
  );
}
