import { useCallback, useEffect, useState, useMemo } from "react";
import { Scene, Verse } from "../types";
import { getPlayScenes, getSceneVerses } from "../services/playService";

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
        setSelectedAct(1);
        setSelectedScene(0);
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

  const getActNumbers = () => {
    const actNumbers = Array.from(
      new Set(scenes.map((scene) => scene.act)),
    ).sort((a, b) => a - b);
    return actNumbers;
  };

  const handleActChange = (actNumber: number) => {
    setSelectedAct(actNumber);
    setSelectedScene(0);
    setVerses([]);
  };

  const handleSceneChange = (sceneIndex: number) => {
    setSelectedScene(sceneIndex);
    loadVerses(sceneIndex);
  };

  const currentScene = currentActScenes[selectedScene] || null;

  return {
    // Data
    scenes,
    verses,
    currentActScenes,
    currentScene,

    // State
    loading,
    versesLoading,
    selectedAct,
    selectedScene,

    // Actions
    handleActChange,
    handleSceneChange,

    // Computed
    actNumbers: getActNumbers(),
  };
};
