import React from 'react';
import { ScrollView } from 'react-native';
import { Surface, Text, Appbar } from 'react-native-paper';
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
};

type ResumePageProps = StackScreenProps<RootStackParamList, 'Resume'>;

export default function ResumePage({ navigation, route }: ResumePageProps) {
  const { play, plays } = route.params;
  const { handleTabChange, handleHomePress, handleSwipeNavigate } = usePlayNavigation(plays, play);

  return (
    <Surface style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={play.title} />
      </Appbar.Header>

      <SwipeNavigator
        play={play}
        currentPage="summary"
        onNavigate={handleSwipeNavigate}
      >
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
          contentInsetAdjustmentBehavior="automatic"
        >
          <Text variant="headlineMedium" style={{ marginBottom: 16 }}>
          {play.title}: Résumé
          </Text>

          {play.detailed_summary ? (
            <Text variant="bodyLarge">
              {play.detailed_summary}
            </Text>
          ) : (
            <Text variant="bodyMedium" style={{ opacity: 0.6 }}>
              Résumé non disponible
            </Text>
          )}
        </ScrollView>
      </SwipeNavigator>

      <BottomBar
        value="summary"
        onValueChange={handleTabChange}
        onHomePress={handleHomePress}
      />
    </Surface>
  );
}