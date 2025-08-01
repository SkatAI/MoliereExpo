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
  console.log("🎭 [useSceneManager] Hook initialized with playKey:", playKey);

  const { abort, getAbortController } = useAbortController();
  const [loading, setLoading] = useState(true);
  const [currentSceneKey, setCurrentSceneKey] = useState<string>("");
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [verses, setVerses] = useState<Verse[]>([]);
  const scenesRef = useRef<Scene[]>([]);
  const currentSceneKeyRef = useRef<string>("");
  const lastOptionsRef = useRef<SceneManagerOptions | undefined>(undefined);

  console.log("🎭 [useSceneManager] Current state:", {
    loading,
    currentSceneKey,
    scenesCount: scenes.length,
    versesCount: verses.length,
  });
  console.log("🎭 [useSceneManager] Options:", options);

  // Keep ref in sync with state
  useEffect(() => {
    currentSceneKeyRef.current = currentSceneKey;
  }, [currentSceneKey]);

  // Navigate to specific scene
  const navigateToScene = useCallback(
    async (act: number, scene: number) => {
      const newKey = `${act}-${scene}`;
      console.log(
        "🎭 [navigateToScene] Called with act:",
        act,
        "scene:",
        scene,
      );
      console.log(
        "🎭 [navigateToScene] Current key:",
        currentSceneKeyRef.current,
        "New key:",
        newKey,
      );

      if (newKey === currentSceneKeyRef.current) {
        console.log("🎭 [navigateToScene] Same scene, skipping navigation");
        return;
      }

      // Verify scene exists using ref to avoid dependency
      const sceneExists = scenesRef.current.some(
        (s) => s.act === act && s.scene === scene,
      );
      console.log(
        "🎭 [navigateToScene] Scene exists:",
        sceneExists,
        "Total scenes:",
        scenesRef.current.length,
      );

      if (!sceneExists) {
        console.warn(
          `🎭 [navigateToScene] Scene ${act}-${scene} does not exist`,
        );
        return;
      }

      console.log("🎭 [navigateToScene] Setting new currentSceneKey:", newKey);
      setCurrentSceneKey(newKey);
      setVerses([]); // Clear verses while loading new ones

      // Save reading position (convert to 0-based index for backward compatibility)
      const actScenes = scenesRef.current.filter((s) => s.act === act);
      const sceneIndex = actScenes.findIndex((s) => s.scene === scene);
      console.log(
        "🎭 [navigateToScene] Saving position - act:",
        act,
        "sceneIndex:",
        sceneIndex,
      );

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

    console.log("🎭 [useSceneManager] Options change effect triggered");
    console.log("🎭 [useSceneManager] Has options changed:", hasOptionsChanged);
    console.log("🎭 [useSceneManager] Current options:", options);
    console.log("🎭 [useSceneManager] Last options:", lastOptionsRef.current);

    if (
      hasOptionsChanged &&
      options?.initialAct &&
      options?.initialScene &&
      scenes.length > 0
    ) {
      const targetKey = `${options.initialAct}-${options.initialScene}`;
      console.log(
        "🎭 [useSceneManager] Navigating to new deeplink scene:",
        targetKey,
      );
      navigateToScene(options.initialAct, options.initialScene);
    }

    lastOptionsRef.current = options;
  }, [
    options?.initialAct,
    options?.initialScene,
    scenes.length,
    navigateToScene,
  ]);

  // Parse current scene key to get act and scene numbers
  const { currentAct, currentSceneNumber } = useMemo(() => {
    console.log(
      "🎭 [useSceneManager] Parsing currentSceneKey:",
      currentSceneKey,
    );
    if (!currentSceneKey) return { currentAct: null, currentSceneNumber: null };
    const [act, scene] = currentSceneKey.split("-").map(Number);
    const result = { currentAct: act, currentSceneNumber: scene };
    console.log("🎭 [useSceneManager] Parsed result:", result);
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
    console.log("🎭 [useSceneManager] useEffect - Load scenes triggered");
    const loadScenes = async () => {
      try {
        console.log("🎭 [useSceneManager] Loading scenes for play:", playKey);
        setLoading(true);
        const controller = getAbortController();
        const playScenes = await getPlayScenes(playKey);

        if (controller.signal.aborted) {
          console.log("🎭 [useSceneManager] Load scenes aborted");
          return;
        }

        console.log(
          "🎭 [useSceneManager] Loaded scenes:",
          playScenes.length,
          "scenes",
        );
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
              console.log(
                "🎭 [useSceneManager] Using provided initial scene - act:",
                initialAct,
                "scene:",
                initialScene,
              );
            } else {
              console.warn(
                "🎭 [useSceneManager] Provided initial scene doesn't exist, falling back to saved position",
              );
            }
          }

          // Priority 2: Use saved position if no initial scene provided or invalid
          if (initialAct === 1 && initialScene === 1) {
            const savedPosition = await getReadingPosition(playKey);
            console.log("🎭 [useSceneManager] Saved position:", savedPosition);

            if (savedPosition) {
              console.log(
                "🎭 [useSceneManager] Using saved position - act:",
                savedPosition.act,
                "scene index:",
                savedPosition.scene,
              );
              // savedPosition.scene is a 0-based index from old implementation
              const actScenes = playScenes.filter(
                (s) => s.act === savedPosition.act,
              );
              console.log(
                "🎭 [useSceneManager] Found",
                actScenes.length,
                "scenes in act",
                savedPosition.act,
              );
              if (actScenes.length > savedPosition.scene) {
                const targetScene = actScenes[savedPosition.scene];
                initialAct = targetScene.act;
                initialScene = targetScene.scene;
                console.log(
                  "🎭 [useSceneManager] Resolved to act:",
                  initialAct,
                  "scene:",
                  initialScene,
                );
              }
            } else {
              // Priority 3: Default to first scene
              const firstScene = playScenes[0];
              initialAct = firstScene.act;
              initialScene = firstScene.scene;
              console.log(
                "🎭 [useSceneManager] No saved position, defaulting to first scene - act:",
                initialAct,
                "scene:",
                initialScene,
              );
            }
          }

          const newKey = `${initialAct}-${initialScene}`;
          console.log(
            "🎭 [useSceneManager] Setting initial currentSceneKey:",
            newKey,
          );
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
      console.log("🎭 [useSceneManager] Cleaning up scene loading effect");
      abort();
    };
  }, [playKey, getAbortController, abort]);

  // Load verses when scene changes
  useEffect(() => {
    console.log(
      "🎭 [useSceneManager] useEffect - Load verses triggered. Act:",
      currentAct,
      "Scene:",
      currentSceneNumber,
    );
    if (!currentAct || !currentSceneNumber) {
      console.log(
        "🎭 [useSceneManager] No act or scene number, skipping verse load",
      );
      return;
    }

    const loadVerses = async () => {
      try {
        console.log(
          "🎭 [useSceneManager] Loading verses for act:",
          currentAct,
          "scene:",
          currentSceneNumber,
        );
        const controller = getAbortController();
        const sceneVerses = await getSceneVerses(
          playKey,
          currentAct,
          currentSceneNumber,
        );

        if (controller.signal.aborted) {
          console.log("🎭 [useSceneManager] Load verses aborted");
          return;
        }

        console.log(
          "🎭 [useSceneManager] Loaded",
          sceneVerses.length,
          "verses",
        );
        setVerses(sceneVerses);
      } catch (error) {
        console.error("🎭 [useSceneManager] Error loading verses:", error);
        setVerses([]);
      }
    };

    loadVerses();
  }, [playKey, currentAct, currentSceneNumber, getAbortController]);

  // Navigate to previous scene
  const navigateToPrevious = useCallback(() => {
    console.log(
      "🎭 [navigateToPrevious] Called. currentIndex:",
      currentIndex,
      "isFirstScene:",
      isFirstScene,
    );
    if (currentIndex <= 0) return;
    const prevScene = scenes[currentIndex - 1];
    if (prevScene) {
      navigateToScene(prevScene.act, prevScene.scene);
    }
  }, [scenes, currentIndex, navigateToScene]);

  // Navigate to next scene
  const navigateToNext = useCallback(() => {
    console.log(
      "🎭 [navigateToNext] Called. currentIndex:",
      currentIndex,
      "isLastScene:",
      isLastScene,
    );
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
