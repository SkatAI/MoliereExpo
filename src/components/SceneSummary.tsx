import React, { useState, useCallback, useEffect } from "react";
import { View, StyleSheet, TouchableOpacity, Text as RNText } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { Scene } from "../types";
import { MaterialIcons } from '@expo/vector-icons';

interface SceneSummaryProps {
  scene: Scene;
  maxLines?: number;
}

const SceneSummary: React.FC<SceneSummaryProps> = ({
  scene,
  maxLines = 5
}) => {
  const theme = useTheme();
  const [isExpanded, setIsExpanded] = useState(false);
  const [shouldShowToggle, setShouldShowToggle] = useState(false);
  const [isLayoutMeasured, setIsLayoutMeasured] = useState(false);

  // Use native RNText for initial measurement
  const handleTextLayout = useCallback((event: any) => {
    if (isLayoutMeasured) return;
    
    const { lines } = event.nativeEvent;
    const lineCount = lines.length;
    const needsToggle = lineCount > maxLines;
    
    console.log(`SceneSummary: text has ${lineCount} lines, maxLines: ${maxLines}, needsToggle: ${needsToggle}`);
    
    setShouldShowToggle(needsToggle);
    setIsLayoutMeasured(true);
  }, [maxLines, isLayoutMeasured]);

  const toggleExpanded = useCallback(() => {
    setIsExpanded(prev => !prev);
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
    <View>
      {/* Hidden text for measurement */}
      {!isLayoutMeasured && (
        <RNText
          style={{ 
            position: 'absolute', 
            opacity: 0, 
            pointerEvents: 'none',
            fontSize: 14,
            lineHeight: 20 
          }}
          onTextLayout={handleTextLayout}
        >
          {scene.summary}
        </RNText>
      )}
      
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
          variant="bodySmall"
          numberOfLines={shouldShowToggle && !isExpanded ? maxLines : undefined}
        >
          {scene.summary}
        </Text>
      </WrapperComponent>
    </View>
  );
};

export default SceneSummary;