import React from "react";
import { View } from "react-native";
import { Button, useTheme } from "react-native-paper";

interface BottomSceneNavigationProps {
  onPrevious: () => void;
  onNext: () => void;
  isFirstScene: boolean;
  isLastScene: boolean;
}

const BottomSceneNavigation: React.FC<BottomSceneNavigationProps> = ({
  onPrevious,
  onNext,
  isFirstScene,
  isLastScene,
}) => {
  const theme = useTheme();

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginVertical: 16,
        gap: 12,
        paddingHorizontal: 16,
      }}
    >
      {!isFirstScene && (
        <Button
          mode="outlined"
          onPress={onPrevious}
          style={{
            borderColor: theme.colors.primary,
            maxWidth: 150,
          }}
          labelStyle={{
            color: theme.colors.primary,
            fontSize: 14,
          }}
          contentStyle={{
            paddingVertical: 4,
          }}
          accessibilityRole="button"
          accessibilityLabel="Scène précédente"
          accessibilityHint="Naviguer vers la scène précédente"
        >
          Précédente
        </Button>
      )}

      {!isLastScene && (
        <Button
          mode="contained"
          onPress={onNext}
          style={{
            backgroundColor: theme.colors.primary,
            maxWidth: 150,
          }}
          labelStyle={{
            fontSize: 14,
          }}
          contentStyle={{
            paddingVertical: 4,
          }}
          accessibilityRole="button"
          accessibilityLabel="Scène suivante"
          accessibilityHint="Naviguer vers la scène suivante"
        >
          Suivante
        </Button>
      )}
    </View>
  );
};

export default BottomSceneNavigation;
