import React from 'react';
import { ScrollView } from 'react-native';
import { Surface, Text, Appbar, useTheme } from 'react-native-paper';
import { StackScreenProps } from '@react-navigation/stack';
import { Play } from '../types';
import BottomBar from '../components/BottomBar';
import SwipeNavigator from '../components/SwipeNavigator';
import { usePlayNavigation } from '../hooks/usePlayNavigation';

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
  const { handleTabChange, handleHomePress, handleSwipeNavigate } = usePlayNavigation(plays, play);
  const theme = useTheme();

  return (
    <Surface style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={play.title} />
      </Appbar.Header>

      <SwipeNavigator
        play={play}
        currentPage="read"
        onNavigate={handleSwipeNavigate}
      >
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
          contentInsetAdjustmentBehavior="automatic"
        >
          <Text variant="headlineMedium" style={{ marginBottom: 16 }}>
            Scènes
          </Text>

          <Text variant="titleLarge" style={{ marginBottom: 8 }}>
            Acte 1
          </Text>
        </ScrollView>
      </SwipeNavigator>

      <BottomBar
        value="read"
        onValueChange={handleTabChange}
        onHomePress={handleHomePress}
      />
    </Surface>
  );
}