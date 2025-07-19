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
  const [versesLoading, setVersesLoading] = useState(false);
  const [selectedAct, setSelectedAct] = useState<number | null>(null);
  const [selectedScene, setSelectedScene] = useState<number>(0);

  const loadScenes = useCallback(async () => {
    try {
      setLoading(true);
      const playScenes = await getPlayScenes(playKey);
      setScenes(playScenes);

      if (playScenes.length > 0) {
        // Try to load saved reading position
        const savedPosition = await getReadingPosition(playKey);
        if (savedPosition) {
          // Validate that the saved position is still valid
          const actExists = playScenes.some(
            (scene) => scene.act === savedPosition.act,
          );
          if (actExists) {
            setSelectedAct(savedPosition.act);
            setSelectedScene(savedPosition.scene);
          } else {
            // Fallback to defaults if saved position is invalid
            setSelectedAct(1);
            setSelectedScene(0);
          }
        } else {
          // No saved position, use defaults
          setSelectedAct(1);
          setSelectedScene(0);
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
        setVersesLoading(true);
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
      } finally {
        setVersesLoading(false);
      }
    },
    [playKey, selectedAct, currentActScenes],
  );

  useEffect(() => {
    loadScenes();
  }, [loadScenes]);

  useEffect(() => {
    if (selectedAct && currentActScenes.length > 0) {
      loadVerses(0);
    }
  }, [selectedAct, currentActScenes, loadVerses]);

  const handleActChange = useCallback(
    (actNumber: number) => {
      setSelectedAct(actNumber);
      setSelectedScene(0);
      setVerses([]);

      // Save reading position
      saveReadingPosition(playKey, { act: actNumber, scene: 0 });
    },
    [playKey],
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
    versesLoading,
    selectedAct,
    selectedScene,
    currentActScenes,
    handleActChange,
    handleSceneChange,
  };
};
