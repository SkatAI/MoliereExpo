import React, { useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { Surface, Text, Appbar, Card, ActivityIndicator, useTheme } from 'react-native-paper';
import { StackScreenProps } from '@react-navigation/stack';
import { Play, Character } from '../types';
import BottomBar from '../components/BottomBar';
import SwipeNavigator from '../components/SwipeNavigator';
import { usePlayNavigation } from '../hooks/usePlayNavigation';
import { getPlayCharacters } from '../services/playService';

type RootStackParamList = {
  Home: { plays: Play[] };
  Play: { play: Play; plays: Play[] };
  Resume: { play: Play; plays: Play[] };
  Characters: { play: Play; plays: Play[] };
};

type CharactersPageProps = StackScreenProps<RootStackParamList, 'Characters'>;

export default function CharactersPage({ navigation, route }: CharactersPageProps) {
  const { play, plays } = route.params;
  const { handleTabChange, handleHomePress, handleSwipeNavigate } = usePlayNavigation(plays, play);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const theme = useTheme();

  useEffect(() => {
    loadCharacters();
  }, [play.play_key]);

  const loadCharacters = async () => {
    try {
      setLoading(true);
      const playCharacters = await getPlayCharacters(play.play_key);
      setCharacters(playCharacters);
    } catch (error) {
      console.error('Error loading characters:', error);
    } finally {
      setLoading(false);
    }
  };

  const featuredCharacters = characters.filter(char => char.featured);
  const otherCharacters = characters.filter(char => !char.featured);

  return (
    <Surface style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={play.title} />
      </Appbar.Header>

      <SwipeNavigator
        play={play}
        currentPage="presentation"
        onNavigate={handleSwipeNavigate}
      >
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
          contentInsetAdjustmentBehavior="automatic"
        >
          <Text variant="headlineMedium" style={{ marginBottom: 16 }}>
            Personnages
          </Text>

          {loading ? (
            <ActivityIndicator size="large" style={{ marginTop: 32 }} />
          ) : (
            <>
              {featuredCharacters.length > 0 && (
                <>
                  <Text variant="titleMedium" style={{ marginBottom: 12 }}>
                    Personnages principaux
                  </Text>
                  {featuredCharacters.map((character) => (
                    <Card key={character.id} style={{ marginBottom: 16 }}>
                      <Card.Content>
                        <Text variant="titleMedium" style={{ marginBottom: 8 }}>
                          {character.name}
                        </Text>
                        <Text variant="bodyMedium">
                          {character.long_bio}
                        </Text>
                      </Card.Content>
                    </Card>
                  ))}
                </>
              )}

              {otherCharacters.length > 0 && (
                <>
                  <Text variant="titleMedium" style={{ marginBottom: 12, marginTop: 16 }}>
                    Autres personnages
                  </Text>
                  {otherCharacters.map((character) => (
                    <Card key={character.id} style={{ marginBottom: 16 }}>
                      <Card.Content>
                        <Text variant="titleMedium" style={{ marginBottom: 8 }}>
                          {character.name}
                        </Text>
                        <Text variant="bodyMedium">
                          {character.long_bio}
                        </Text>
                      </Card.Content>
                    </Card>
                  ))}
                </>
              )}

              {characters.length === 0 && !loading && (
                <Text variant="bodyMedium" style={{ opacity: 0.6, textAlign: 'center', marginTop: 32 }}>
                  Aucun personnage disponible
                </Text>
              )}
            </>
          )}
        </ScrollView>
      </SwipeNavigator>

      <BottomBar
        value="characters"
        onValueChange={handleTabChange}
        onHomePress={handleHomePress}
      />
    </Surface>
  );
}