import React, { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import { Surface, Text, Card, ActivityIndicator } from 'react-native-paper';
import { StackNavigationProp } from '@react-navigation/stack';
import { getDatabase } from '../services/database';
import { getAllPlays } from '../services/playService';
import { Play } from '../types';

type RootStackParamList = {
  Home: undefined;
  Play: { play: Play };
};

type HomePageNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

interface HomePageProps {
  navigation: HomePageNavigationProp;
}

export default function HomePage({ navigation }: HomePageProps) {
  const [plays, setPlays] = useState<Play[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Initialize database
      await getDatabase();
      console.log('Database initialized');

      // Load plays
      const existingPlays = await getAllPlays();
      setPlays(existingPlays);

      setIsLoading(false);
    } catch (err) {
      console.error('App initialization error:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
      setIsLoading(false);
    }
  };

  const handlePlayPress = (play: Play) => {
    navigation.navigate('Play', { play });
  };

  if (isLoading) {
    return (
      <Surface style={styles.container}>
        <ActivityIndicator size="large" />
        <Text variant="bodyLarge" style={styles.loadingText}>Loading...</Text>
      </Surface>
    );
  }

  return (
    <Surface style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>Molière.love</Text>
      <Text variant="bodySmall" style={styles.description}>
        Le français 🇫🇷 est la langue de Molière,
        mais depuis 400 ans ⚜️ le français a bien évolué. Voici les pièces de Molière en français MODERNE
      </Text>

      {error && (
        <Text variant="bodyMedium" style={styles.errorText}>{error}</Text>
      )}

      {plays.map((play) => (
        <Card 
          key={play.play_key} 
          style={styles.playCard}
          onPress={() => handlePlayPress(play)}
        >
          <Card.Content>
            <Text variant="titleLarge">{play.title}</Text>
            <Text variant="bodySmall" style={styles.playSubtitle}>{play.subtitle}</Text>
          </Card.Content>
        </Card>
      ))}
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  loadingText: {
    marginTop: 16,
  },
  title: {
    marginBottom: 8,
    color: '#1976d2',
    fontWeight: 'bold',
  },
  description: {
    opacity: 0.6,
    marginBottom: 24,
    textAlign: 'center',
  },
  errorText: {
    color: '#d32f2f',
    marginBottom: 16,
    textAlign: 'center',
  },
  playCard: {
    width: '100%',
    marginBottom: 8,
  },
  playSubtitle: {
    opacity: 0.6,
  },
});