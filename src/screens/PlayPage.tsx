import React from 'react';
import { ScrollView } from 'react-native';
import { Surface, Text, Appbar } from 'react-native-paper';
import { StackScreenProps } from '@react-navigation/stack';
import { Play } from '../types';
import InfoCard from '../components/InfoCard';

type RootStackParamList = {
  Home: { plays: Play[] };
  Play: { play: Play };
};

type PlayPageProps = StackScreenProps<RootStackParamList, 'Play'>;

export default function PlayPage({ navigation, route }: PlayPageProps) {
  const { play } = route.params;

  return (
    <Surface style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={play.title} />
      </Appbar.Header>

      <ScrollView
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        contentInsetAdjustmentBehavior="automatic"
      >
        <Text variant="headlineLarge" style={{ marginBottom: 8 }}>
          {play.title}
        </Text>

        {play.subtitle && (
          <Text variant="titleMedium" style={{ marginBottom: 16 }}>
            {play.subtitle}
          </Text>
        )}

        {play.summary && (
          <InfoCard title="Résumé" content={play.summary} />
        )}

        {play.presentation && (
          <InfoCard title="La pièce" content={play.presentation} />
        )}

        {play.quote && (
          <InfoCard title="Citation" content={play.quote} />
        )}


      </ScrollView>
    </Surface>
  );
}
