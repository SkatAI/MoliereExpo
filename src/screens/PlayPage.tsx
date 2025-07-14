import React from 'react';
import { ScrollView } from 'react-native';
import { Surface, Text, Appbar } from 'react-native-paper';
import { StackScreenProps } from '@react-navigation/stack';
import { Play } from '../types';
import InfoCard from '../components/InfoCard';
import BottomBar from '../components/BottomBar';
import SwipeNavigator from '../components/SwipeNavigator';
import { usePlayNavigation } from '../hooks/usePlayNavigation';

type RootStackParamList = {
  Home: { plays: Play[] };
  Play: { play: Play; plays: Play[] };
  Resume: { play: Play; plays: Play[] };
  Characters: { play: Play; plays: Play[] };
};

type PlayPageProps = StackScreenProps<RootStackParamList, 'Play'>;

export default function PlayPage({ navigation, route }: PlayPageProps) {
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
        currentPage="presentation"
        onNavigate={handleSwipeNavigate}
      >
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
          contentInsetAdjustmentBehavior="automatic"
        >
          {play.subtitle && (
            <Text variant="titleSmall" style={{ marginBottom: 16 }}>
              {play.subtitle}
            </Text>
          )}

          {play.summary && (
            <InfoCard title="En quelques mots" content={play.summary} />
          )}

          {play.presentation && (
            <InfoCard title="Le contexte" content={play.presentation} />
          )}

          {play.quote && (
            <InfoCard title="Citation" content={play.quote} />
          )}
        </ScrollView>
      </SwipeNavigator>

      <BottomBar 
        value="presentation" 
        onValueChange={handleTabChange}
        onHomePress={handleHomePress}
      />
    </Surface>
  );
}
