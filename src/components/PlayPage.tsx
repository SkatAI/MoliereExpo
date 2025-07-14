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
    <Surface>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={play.title} />
      </Appbar.Header>
      
      <ScrollView contentInsetAdjustmentBehavior="automatic">
        <Text variant="headlineLarge">{play.title}</Text>
        
        {play.subtitle && (
          <Text variant="titleMedium">{play.subtitle}</Text>
        )}
        
        <Card>
          <Card.Content>
            <Text variant="labelLarge">Citation</Text>
            <Text variant="bodyLarge">"{play.quote}"</Text>
          </Card.Content>
        </Card>
        
        {play.presentation && (
          <Card>
            <Card.Content>
              <Text variant="labelLarge">Présentation</Text>
              <Text variant="bodyMedium">{play.presentation}</Text>
            </Card.Content>
          </Card>
        )}
        
        <Card>
          <Card.Content>
            <Text variant="labelLarge">Résumé</Text>
            <Text variant="bodyMedium">{play.summary}</Text>
          </Card.Content>
        </Card>
      </ScrollView>
    </Surface>
  );
}

