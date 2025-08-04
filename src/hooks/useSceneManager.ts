import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { Scene, Verse } from "../types";
import { getPlayScenes, getSceneVerses } from "../services/playService";
import {
  saveReadingPosition,
  getReadingPosition,
} from "../services/storageService";
import { useAbortController } from "./useAbortController";

interface SceneManagerResult {
  scenes: Scene[];
  currentScene: Scene | null;
  verses: Verse[];
  loading: boolean;
  isFirstScene: boolean;
  isLastScene: boolean;
  progress: number;
  navigateToScene: (act: number, scene: number) => Promise<void>;
  navigateToPrevious: () => void;
  navigateToNext: () => void;
}

interface SceneManagerOptions {
  initialAct?: number;
  initialScene?: number;
}

export function useSceneManager(
  playKey: string,
  options?: SceneManagerOptions,
): SceneManagerResult {
  const { abort, getAbortController } = useAbortController();
  const [loading, setLoading] = useState(true);
  const [currentSceneKey, setCurrentSceneKey] = useState<string>("");
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [verses, setVerses] = useState<Verse[]>([]);
  const scenesRef = useRef<Scene[]>([]);
  const currentSceneKeyRef = useRef<string>("");
  const lastOptionsRef = useRef<SceneManagerOptions | undefined>(undefined);

  // Keep ref in sync with state
  useEffect(() => {
    currentSceneKeyRef.current = currentSceneKey;
  }, [currentSceneKey]);

  // Navigate to specific scene
  const navigateToScene = useCallback(
    async (act: number, scene: number) => {
      const newKey = `${act}-${scene}`;

      if (newKey === currentSceneKeyRef.current) {
        return;
      }

      // Verify scene exists using ref to avoid dependency
      const sceneExists = scenesRef.current.some(
        (s) => s.act === act && s.scene === scene,
      );

      if (!sceneExists) {
        return;
      }

      setCurrentSceneKey(newKey);
      setVerses([]); // Clear verses while loading new ones

      // Save reading position (convert to 0-based index for backward compatibility)
      const actScenes = scenesRef.current.filter((s) => s.act === act);
      const sceneIndex = actScenes.findIndex((s) => s.scene === scene);

      if (sceneIndex >= 0) {
        await saveReadingPosition(playKey, { act, scene: sceneIndex });
      }
    },
    [playKey],
  );

  // Handle changes in deeplink options
  useEffect(() => {
    const hasOptionsChanged =
      options?.initialAct !== lastOptionsRef.current?.initialAct ||
      options?.initialScene !== lastOptionsRef.current?.initialScene;

    if (
      hasOptionsChanged &&
      options?.initialAct &&
      options?.initialScene &&
      scenes.length > 0
    ) {
      const targetKey = `${options.initialAct}-${options.initialScene}`;
      navigateToScene(options.initialAct, options.initialScene);
    }

    lastOptionsRef.current = options;
  }, [options, scenes.length, navigateToScene]);

  // Parse current scene key to get act and scene numbers
  const { currentAct, currentSceneNumber } = useMemo(() => {
    if (!currentSceneKey) return { currentAct: null, currentSceneNumber: null };
    const [act, scene] = currentSceneKey.split("-").map(Number);
    const result = { currentAct: act, currentSceneNumber: scene };
    return result;
  }, [currentSceneKey]);

  // Find current scene object
  const currentScene = useMemo(() => {
    if (!currentAct || !currentSceneNumber) return null;
    return (
      scenes.find(
        (s) => s.act === currentAct && s.scene === currentSceneNumber,
      ) || null
    );
  }, [scenes, currentAct, currentSceneNumber]);

  // Calculate navigation state
  const currentIndex = useMemo(() => {
    if (!currentScene) return -1;
    return scenes.findIndex(
      (s) => s.act === currentScene.act && s.scene === currentScene.scene,
    );
  }, [scenes, currentScene]);

  const isFirstScene = currentIndex === 0;
  const isLastScene = scenes.length > 0 && currentIndex === scenes.length - 1;
  const progress =
    scenes.length > 0 && currentIndex >= 0
      ? (currentIndex + 1) / scenes.length
      : 0;

  // Load all scenes on mount
  useEffect(() => {
    const loadScenes = async () => {
      try {
        setLoading(true);
        const controller = getAbortController();
        const playScenes = await getPlayScenes(playKey);

        if (controller.signal.aborted) {
          return;
        }

        setScenes(playScenes);
        scenesRef.current = playScenes;

        if (playScenes.length > 0) {
          let initialAct = 1;
          let initialScene = 1;

          // Priority 1: Use provided initial scene parameters (for deeplinks)
          if (options?.initialAct && options?.initialScene) {
            const sceneExists = playScenes.some(
              (s) =>
                s.act === options.initialAct &&
                s.scene === options.initialScene,
            );
            if (sceneExists) {
              initialAct = options.initialAct;
              initialScene = options.initialScene;
            } else {
              console.warn(
                "🎭 [useSceneManager] Provided initial scene doesn't exist, falling back to saved position",
              );
            }
          }

          // Priority 2: Use saved position if no initial scene provided or invalid
          if (initialAct === 1 && initialScene === 1) {
            const savedPosition = await getReadingPosition(playKey);

            if (savedPosition) {
              const actScenes = playScenes.filter(
                (s) => s.act === savedPosition.act,
              );
              if (actScenes.length > savedPosition.scene) {
                const targetScene = actScenes[savedPosition.scene];
                initialAct = targetScene.act;
                initialScene = targetScene.scene;
              }
            } else {
              // Priority 3: Default to first scene
              const firstScene = playScenes[0];
              initialAct = firstScene.act;
              initialScene = firstScene.scene;
            }
          }

          const newKey = `${initialAct}-${initialScene}`;
          setCurrentSceneKey(newKey);
        }
      } catch (error) {
        console.error("Error loading scenes:", error);
      } finally {
        setLoading(false);
      }
    };

    loadScenes();

    // Cleanup
    return () => {
      abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playKey, getAbortController, abort]);

  // Load verses when scene changes
  useEffect(() => {
    if (!currentAct || !currentSceneNumber) {
      return;
    }

    const loadVerses = async () => {
      try {
        const controller = getAbortController();
        const sceneVerses = await getSceneVerses(
          playKey,
          currentAct,
          currentSceneNumber,
        );

        if (controller.signal.aborted) {
          return;
        }

        setVerses(sceneVerses);
      } catch (error) {
        setVerses([]);
      }
    };

    loadVerses();
  }, [playKey, currentAct, currentSceneNumber, getAbortController]);

  // Navigate to previous scene
  const navigateToPrevious = useCallback(() => {
    if (currentIndex <= 0) return;
    const prevScene = scenes[currentIndex - 1];
    if (prevScene) {
      navigateToScene(prevScene.act, prevScene.scene);
    }
  }, [scenes, currentIndex, navigateToScene]);

  // Navigate to next scene
  const navigateToNext = useCallback(() => {
    if (currentIndex < 0 || currentIndex >= scenes.length - 1) return;
    const nextScene = scenes[currentIndex + 1];
    if (nextScene) {
      navigateToScene(nextScene.act, nextScene.scene);
    }
  }, [scenes, currentIndex, navigateToScene]);

  return useMemo(
    () => ({
      scenes,
      currentScene,
      verses,
      loading,
      isFirstScene,
      isLastScene,
      progress,
      navigateToScene,
      navigateToPrevious,
      navigateToNext,
    }),
    [
      scenes,
      currentScene,
      verses,
      loading,
      isFirstScene,
      isLastScene,
      progress,
      navigateToScene,
      navigateToPrevious,
      navigateToNext,
    ],
  );
}
