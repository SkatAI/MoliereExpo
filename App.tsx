import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import { PaperProvider, Surface, Text, Card, ActivityIndicator } from 'react-native-paper';
import { getDatabase } from './src/services/database';
import { getAllPlays } from './src/services/playService';
import { Play } from './src/types';

export default function App() {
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


  if (isLoading) {
    return (
      <PaperProvider>
        <Surface style={styles.container}>
          <ActivityIndicator size="large" />
          <Text variant="bodyLarge" style={styles.loadingText}>Loading...</Text>
          <StatusBar style="auto" />
        </Surface>
      </PaperProvider>
    );
  }

  return (
    <PaperProvider>
      <Surface style={styles.container}>
        <Text variant="headlineMedium" style={styles.title}>Molière.love</Text>
        <Text variant="bodySmall"  style={styles.playKey}>Le français 🇫🇷 est la langue de Molière,
        mais depuis 400 ans ⚜️ le français a bien évolué. Voici les pièces de Molière en français MODERNE</Text>

        {error && (
          <Text variant="bodyMedium" style={styles.errorText}>{error}</Text>
        )}

        {/* <Text variant="bodyMedium" style={styles.subtitle}>
          Database initialized! Found {plays.length} plays
        </Text> */}

        {plays.map((play) => (
          <Card key={play.play_key} style={styles.playCard}>
            <Card.Content>
              <Text variant="titleLarge">{play.title}</Text>
              <Text variant="bodySmall" style={styles.playKey}>{play.subtitle}</Text>
            </Card.Content>
          </Card>
        ))}

        <StatusBar style="auto" />
      </Surface>
    </PaperProvider>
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
  errorText: {
    color: '#d32f2f',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    marginBottom: 16,
  },
  playCard: {
    width: '100%',
    marginBottom: 8,
  },
  playKey: {
    opacity: 0.6,
  },
});
