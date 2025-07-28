import { useState, useEffect, useCallback, useMemo } from "react";
import { Scene, Verse } from "../types";
import { getPlayScenes, getSceneVerses } from "../services/playService";
import {
  saveReadingPosition,
  getReadingPosition,
} from "../services/storageService";

export const useSceneData = (playKey: string) => {
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [verses, setVerses] = useState<Verse[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAct, setSelectedAct] = useState<number | null>(null);
  const [selectedScene, setSelectedScene] = useState<number>(0);

  const loadScenes = useCallback(async () => {
    try {
      setLoading(true);
      const playScenes = await getPlayScenes(playKey);
      setScenes(playScenes);

      if (playScenes.length > 0) {
        let actToLoad = 1;
        let sceneToLoad = 0;

        // Try to load saved reading position
        const savedPosition = await getReadingPosition(playKey);
        if (savedPosition) {
          // Validate that the saved position is still valid
          const actExists = playScenes.some(
            (scene) => scene.act === savedPosition.act,
          );
          if (actExists) {
            actToLoad = savedPosition.act;
            sceneToLoad = savedPosition.scene;
          }
        }

        setSelectedAct(actToLoad);
        setSelectedScene(sceneToLoad);

        // Load initial verses in parallel
        const actScenes = playScenes.filter((scene) => scene.act === actToLoad);
        if (actScenes[sceneToLoad]) {
          const scene = actScenes[sceneToLoad];
          const sceneVerses = await getSceneVerses(
            playKey,
            scene.act,
            scene.scene,
          );
          setVerses(sceneVerses);
        }
      }
    } catch (error) {
      console.error("Error loading scenes:", error);
    } finally {
      setLoading(false);
    }
  }, [playKey]);

  const currentActScenes = useMemo(() => {
    return selectedAct
      ? scenes.filter((scene) => scene.act === selectedAct)
      : [];
  }, [selectedAct, scenes]);

  const loadVerses = useCallback(
    async (sceneIndex: number) => {
      if (!selectedAct || !currentActScenes[sceneIndex]) return;

      try {
        const scene = currentActScenes[sceneIndex];
        const sceneVerses = await getSceneVerses(
          playKey,
          scene.act,
          scene.scene,
        );
        setVerses(sceneVerses);
      } catch (error) {
        console.error("Error loading verses:", error);
        setVerses([]);
      }
    },
    [playKey, selectedAct, currentActScenes],
  );

  useEffect(() => {
    loadScenes();
  }, [loadScenes]);

  const handleActChange = useCallback(
    async (actNumber: number) => {
      setSelectedAct(actNumber);
      setSelectedScene(0);
      setVerses([]);

      // Load verses for the first scene of the new act
      try {
        const actScenes = scenes.filter((scene) => scene.act === actNumber);
        if (actScenes.length > 0) {
          const firstScene = actScenes[0];
          const sceneVerses = await getSceneVerses(
            playKey,
            firstScene.act,
            firstScene.scene,
          );
          setVerses(sceneVerses);
        }
      } catch (error) {
        console.error("Error loading verses for new act:", error);
        setVerses([]);
      }

      // Save reading position
      saveReadingPosition(playKey, { act: actNumber, scene: 0 });
    },
    [playKey, scenes],
  );

  const handleSceneChange = useCallback(
    (sceneIndex: number) => {
      setSelectedScene(sceneIndex);
      loadVerses(sceneIndex);

      // Save reading position
      if (selectedAct) {
        saveReadingPosition(playKey, { act: selectedAct, scene: sceneIndex });
      }
    },
    [playKey, selectedAct, loadVerses],
  );

  return {
    scenes,
    verses,
    loading,
    selectedAct,
    selectedScene,
    currentActScenes,
    handleActChange,
    handleSceneChange,
  };
};
