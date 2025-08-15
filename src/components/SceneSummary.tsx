import React, { useState, useCallback } from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { Scene } from "../types";
import { MaterialIcons } from "@expo/vector-icons";

interface SceneSummaryProps {
  scene: Scene;
  maxLines?: number;
}

const SceneSummary: React.FC<SceneSummaryProps> = ({ scene, maxLines = 3 }) => {
  const theme = useTheme();
  const [isExpanded, setIsExpanded] = useState(false);
  const [shouldShowToggle, setShouldShowToggle] = useState(false);

  const toggleExpanded = useCallback(() => {
    setIsExpanded((prev) => !prev);
  }, []);

  const handleTextLayout = useCallback(
    (event: any) => {
      const { lines } = event.nativeEvent;
      setShouldShowToggle(lines.length > maxLines);
    },
    [maxLines],
  );

  const styles = StyleSheet.create({
    container: {
      marginBottom: 16,
      marginTop: 8,
    },
    titleRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: 4,
    },
    titleText: {
      flex: 1,
      paddingBottom: 4,
      color: theme.colors.secondary,
      fontWeight: "600",
    },
    toggleButton: {
      margin: 0,
      paddingTop: -16,
      width: 24,
      height: 24,
    },
  });

  const WrapperComponent = shouldShowToggle ? TouchableOpacity : View;
  const wrapperProps = shouldShowToggle
    ? { onPress: toggleExpanded, activeOpacity: 0.7 }
    : {};

  return (
    <WrapperComponent style={styles.container} {...wrapperProps}>
      <View style={styles.titleRow}>
        <Text variant="titleMedium" style={styles.titleText}>
          {scene.subtitle || "Résumé"}
        </Text>
        {shouldShowToggle && (
          <MaterialIcons
            name={isExpanded ? "expand-less" : "expand-more"}
            size={20}
            color={theme.colors.onSurface}
            style={styles.toggleButton}
          />
        )}
      </View>

      {/* Hidden text to measure actual lines */}
      <Text
        variant="bodyMedium"
        onTextLayout={handleTextLayout}
        style={{
          position: "absolute",
          opacity: 0,
          left: 0,
          right: 0,
          zIndex: -1,
          paddingLeft: 16,
        }}
      >
        {scene.summary}
      </Text>

      <Text
        variant="bodyMedium"
        numberOfLines={shouldShowToggle && !isExpanded ? maxLines : undefined}
        style={{ paddingLeft: 16 }}
      >
        {scene.summary}
      </Text>
    </WrapperComponent>
  );
};

export default SceneSummary;
