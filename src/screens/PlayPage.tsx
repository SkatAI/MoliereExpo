import React from 'react';
import { ScrollView } from 'react-native';
import { Surface, Text, Card, Appbar } from 'react-native-paper';
import { StackScreenProps } from '@react-navigation/stack';
import { Play } from '../types';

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

        <Card style={{ marginBottom: 16 }}>
          <Card.Content>
            <Text variant="labelLarge" style={{ marginBottom: 4 }}>Citation</Text>
            <Text variant="bodyLarge">"{play.quote}"</Text>
          </Card.Content>
        </Card>

        {play.presentation && (
          <Card style={{ marginBottom: 16 }}>
            <Card.Content>
              <Text variant="labelLarge" style={{ marginBottom: 4 }}>Présentation</Text>
              <Text variant="bodyMedium">{play.presentation}</Text>
            </Card.Content>
          </Card>
        )}

        <Card>
          <Card.Content>
            <Text variant="labelLarge" style={{ marginBottom: 4 }}>Résumé</Text>
            <Text variant="bodyMedium">{play.summary}</Text>
          </Card.Content>
        </Card>
      </ScrollView>
    </Surface>
  );
}
