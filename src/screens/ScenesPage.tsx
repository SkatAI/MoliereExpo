import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Surface, Text, Appbar, useTheme, Button, ActivityIndicator } from 'react-native-paper';
import { StackScreenProps } from '@react-navigation/stack';
import { Play, Scene } from '../types';
import BottomBar from '../components/BottomBar';
import { usePlayNavigation } from '../hooks/usePlayNavigation';
import { getPlayScenes } from '../services/playService';
import { toRoman } from '../utils/romanNumerals';

type RootStackParamList = {
  Home: { plays: Play[] };
  Play: { play: Play; plays: Play[] };
  Resume: { play: Play; plays: Play[] };
  Characters: { play: Play; plays: Play[] };
  Scenes: { play: Play; plays: Play[] };
};

type ScenesPageProps = StackScreenProps<RootStackParamList, 'Scenes'>;

export default function ScenesPage({ navigation, route }: ScenesPageProps) {
  const { play, plays } = route.params;
  const { handleTabChange, handleHomePress } = usePlayNavigation(plays, play);
  const theme = useTheme();
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAct, setSelectedAct] = useState<number | null>(null);

  useEffect(() => {
    loadScenes();
  }, [play.play_key]);

  const loadScenes = async () => {
    try {
      setLoading(true);
      const playScenes = await getPlayScenes(play.play_key);
      setScenes(playScenes);
      if (playScenes.length > 0) {
        setSelectedAct(1);
      }
    } catch (error) {
      console.error('Error loading scenes:', error);
    } finally {
      setLoading(false);
    }
  };

  const getActNumbers = () => {
    const actNumbers = Array.from(new Set(scenes.map(scene => scene.act))).sort((a, b) => a - b);
    return actNumbers;
  };

  const getScenesByAct = (act: number) => {
    return scenes.filter(scene => scene.act === act);
  };

  return (
    <Surface style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={play.title} />
      </Appbar.Header>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
          contentInsetAdjustmentBehavior="automatic"
        >
          {loading ? (
            <ActivityIndicator size="large" style={{ marginTop: 32 }} />
          ) : (
            <>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 16 }}>
                {getActNumbers().map(actNumber => (
                  <Button
                    key={actNumber}
                    mode={selectedAct === actNumber ? 'contained' : 'outlined'}
                    onPress={() => setSelectedAct(actNumber)}
                    style={{ margin: 4 }}
                  >
                    Acte {toRoman(actNumber)}
                  </Button>
                ))}
              </View>

              {selectedAct && (
                <View>
                  {getScenesByAct(selectedAct).map(scene => (
                    <View key={`${scene.act}-${scene.scene}`} style={{ marginBottom: 8 }}>
                      <Text variant="titleMedium">
                        Scène {scene.scene}
                      </Text>
                      {scene.personnages && (
                        <Text variant="bodySmall" style={{ opacity: 0.7 }}>
                          {scene.personnages}
                        </Text>
                      )}
                    </View>
                  ))}
                </View>
              )}

              {scenes.length === 0 && !loading && (
                <Text variant="bodyMedium" style={{ opacity: 0.6, textAlign: 'center', marginTop: 32 }}>
                  Aucune scène disponible
                </Text>
              )}
            </>
          )}
        </ScrollView>

      <BottomBar
        value="read"
        onValueChange={handleTabChange}
        onHomePress={handleHomePress}
      />
    </Surface>
  );
}