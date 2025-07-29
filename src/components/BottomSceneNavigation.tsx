import React from "react";
import { View } from "react-native";
import { Button, useTheme } from "react-native-paper";
import { Scene } from "../types";

interface BottomSceneNavigationProps {
  scenes: Scene[];
  selectedAct: number | null;
  selectedScene: number;
  onActChange: (act: number) => void;
  onSceneChange: (sceneIndex: number) => void;
  onScrollToTop?: () => void;
}

const BottomSceneNavigation: React.FC<BottomSceneNavigationProps> = ({
  scenes,
  selectedAct,
  selectedScene,
  onActChange,
  onSceneChange,
  onScrollToTop,
}) => {
  const theme = useTheme();

  // Get current scene in the context of all scenes in the play
  const getCurrentGlobalSceneIndex = () => {
    if (!selectedAct) return -1;

    let globalIndex = 0;
    for (const scene of scenes) {
      if (scene.act === selectedAct && scene.scene === selectedScene + 1) {
        return globalIndex;
      }
      globalIndex++;
    }
    return -1;
  };

  const currentGlobalIndex = getCurrentGlobalSceneIndex();
  const isFirstScene = currentGlobalIndex <= 0;
  const isLastScene = currentGlobalIndex >= scenes.length - 1;

  const handlePrevious = () => {
    if (isFirstScene) return;

    const prevScene = scenes[currentGlobalIndex - 1];
    if (prevScene) {
      // If different act, change act first
      if (prevScene.act !== selectedAct) {
        onActChange(prevScene.act);
      }
      // Find the scene index within that act
      const actScenes = scenes.filter((s) => s.act === prevScene.act);
      const sceneIndex = actScenes.findIndex(
        (s) => s.scene === prevScene.scene,
      );
      onSceneChange(sceneIndex);
      // Scroll to top after scene change
      setTimeout(() => {
        onScrollToTop?.();
      }, 100);
    }
  };

  const handleNext = () => {
    if (isLastScene) return;

    const nextScene = scenes[currentGlobalIndex + 1];
    if (nextScene) {
      // If different act, change act first
      if (nextScene.act !== selectedAct) {
        onActChange(nextScene.act);
      }
      // Find the scene index within that act
      const actScenes = scenes.filter((s) => s.act === nextScene.act);
      const sceneIndex = actScenes.findIndex(
        (s) => s.scene === nextScene.scene,
      );
      onSceneChange(sceneIndex);
      // Scroll to top after scene change
      setTimeout(() => {
        onScrollToTop?.();
      }, 100);
    }
  };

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
          onPress={handlePrevious}
          style={{
            borderColor: theme.colors.primary,
            flex: 1,
            maxWidth: 150,
          }}
          labelStyle={{
            color: theme.colors.primary,
            fontSize: 14,
          }}
          contentStyle={{
            paddingVertical: 4,
          }}
        >
          Précédente
        </Button>
      )}

      {!isLastScene && (
        <Button
          mode="contained"
          onPress={handleNext}
          style={{
            backgroundColor: theme.colors.primary,
            flex: 1,
            maxWidth: 150,
          }}
          labelStyle={{
            fontSize: 14,
          }}
          contentStyle={{
            paddingVertical: 4,
          }}
        >
          Suivante
        </Button>
      )}
    </View>
  );
};

export default BottomSceneNavigation;
