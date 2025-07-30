import React, { useState, useCallback, useMemo } from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { Scene } from "../types";
import { MaterialIcons } from "@expo/vector-icons";

interface SceneSummaryProps {
  scene: Scene;
  maxLines?: number;
}

const SceneSummary: React.FC<SceneSummaryProps> = ({ scene, maxLines = 5 }) => {
  const theme = useTheme();
  const [isExpanded, setIsExpanded] = useState(false);

  // Simple character count estimation (approximately 50 chars per line)
  const shouldShowToggle = useMemo(() => {
    const estimatedLines = Math.ceil(scene.summary.length / 50);
    return estimatedLines > maxLines;
  }, [scene.summary, maxLines]);

  const toggleExpanded = useCallback(() => {
    setIsExpanded((prev) => !prev);
  }, []);

  const styles = StyleSheet.create({
    container: {
      marginBottom: 16,
      marginTop: 16,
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
      color: theme.colors.primary,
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
        <Text variant="titleSmall" style={styles.titleText}>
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

      <Text
        variant="bodyMedium"
        numberOfLines={shouldShowToggle && !isExpanded ? maxLines : undefined}
      >
        {scene.summary}
      </Text>
    </WrapperComponent>
  );
};

export default SceneSummary;
