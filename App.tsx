import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import { useEffect, useState } from 'react';
import './global.css';
import { initDatabase } from './src/services/database';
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
      await initDatabase();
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
      <View className="flex-1 bg-white items-center justify-center">
        <Text className="text-lg text-gray-600">Loading...</Text>
        <StatusBar style="auto" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white items-center justify-center p-4">
      <Text className="text-2xl font-bold text-blue-600 mb-2">Molière Mobile App</Text>

      {error && (
        <Text className="text-red-500 mb-4 text-center">{error}</Text>
      )}

      <Text className="text-base text-gray-600 mb-4">
        Database initialized! Found {plays.length} plays
      </Text>

      {plays.map((play) => (
        <View key={play.play_key} className="bg-gray-100 p-3 mb-2 rounded-lg w-full">
          <Text className="font-bold text-lg">{play.title}</Text>
          <Text className="text-gray-600 text-sm">{play.play_key}</Text>
        </View>
      ))}

      <StatusBar style="auto" />
    </View>
  );
}
