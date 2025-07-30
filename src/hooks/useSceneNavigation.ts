import { useCallback, useMemo } from "react";
import { Scene } from "../types";

interface SceneNavigationResult {
  currentGlobalIndex: number;
  isFirstScene: boolean;
  isLastScene: boolean;
  progress: number;
  goToPrevious: () => void;
  goToNext: () => void;
  goToScene: (act: number, sceneNumber?: number) => void;
  goToSceneIndex: (act: number, sceneIndex: number) => void;
}

export function useSceneNavigation(
  scenes: Scene[],
  selectedAct: number | null,
  selectedScene: number,
  onActChange: (act: number) => void,
  onSceneChange: (sceneIndex: number) => void,
  onScrollToTop?: () => void,
): SceneNavigationResult {
  // Memoize scenes grouped by act
  const scenesByAct = useMemo(() => {
    const grouped = new Map<number, Scene[]>();
    scenes.forEach((scene) => {
      if (!grouped.has(scene.act)) {
        grouped.set(scene.act, []);
      }
      grouped.get(scene.act)!.push(scene);
    });
    return grouped;
  }, [scenes]);

  // Calculate current global scene index
  const currentGlobalIndex = useMemo(() => {
    if (!selectedAct) return -1;

    let globalIndex = 0;
    for (const scene of scenes) {
      if (scene.act === selectedAct && scene.scene === selectedScene + 1) {
        return globalIndex;
      }
      globalIndex++;
    }
    return -1;
  }, [scenes, selectedAct, selectedScene]);

  const isFirstScene = currentGlobalIndex <= 0;
  const isLastScene = currentGlobalIndex >= scenes.length - 1;
  const progress =
    scenes.length > 0 ? (currentGlobalIndex + 1) / scenes.length : 0;

  // Navigate to specific act and scene
  const goToScene = useCallback(
    (act: number, sceneNumber?: number) => {
      if (act !== selectedAct) {
        onActChange(act);
      }

      if (sceneNumber !== undefined) {
        const actScenes = scenesByAct.get(act) || [];
        const sceneIndex = actScenes.findIndex((s) => s.scene === sceneNumber);
        if (sceneIndex !== -1) {
          onSceneChange(sceneIndex);
        }
      } else {
        // Default to first scene of the act
        onSceneChange(0);
      }

      // Always scroll to top when navigating
      onScrollToTop?.();
    },
    [selectedAct, scenesByAct, onActChange, onSceneChange, onScrollToTop],
  );

  // Navigate by scene index within an act
  const goToSceneIndex = useCallback(
    (act: number, sceneIndex: number) => {
      if (act !== selectedAct) {
        onActChange(act);
      }
      onSceneChange(sceneIndex);
      onScrollToTop?.();
    },
    [selectedAct, onActChange, onSceneChange, onScrollToTop],
  );

  // Navigate to previous scene
  const goToPrevious = useCallback(() => {
    if (isFirstScene) return;

    const prevScene = scenes[currentGlobalIndex - 1];
    if (prevScene) {
      goToScene(prevScene.act, prevScene.scene);
    }
  }, [isFirstScene, scenes, currentGlobalIndex, goToScene]);

  // Navigate to next scene
  const goToNext = useCallback(() => {
    if (isLastScene) return;

    const nextScene = scenes[currentGlobalIndex + 1];
    if (nextScene) {
      goToScene(nextScene.act, nextScene.scene);
    }
  }, [isLastScene, scenes, currentGlobalIndex, goToScene]);

  return {
    currentGlobalIndex,
    isFirstScene,
    isLastScene,
    progress,
    goToPrevious,
    goToNext,
    goToScene,
    goToSceneIndex,
  };
}
