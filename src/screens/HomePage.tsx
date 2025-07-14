import React from 'react';
import { ScrollView } from 'react-native';
import { Surface, Text, Card } from 'react-native-paper';
import { StackScreenProps } from '@react-navigation/stack';
import { Play } from '../types';

type RootStackParamList = {
  Home: { plays: Play[] };
  Play: { play: Play };
};

type HomePageProps = StackScreenProps<RootStackParamList, 'Home'>;

export default function HomePage({ navigation, route }: HomePageProps) {
  const { plays } = route.params;

  const handlePlayPress = (play: Play) => {
    navigation.navigate('Play', { play });
  };

  return (
    <Surface  style={{ flex: 1 }}>
      <ScrollView contentInsetAdjustmentBehavior="automatic">
        <Text variant="headlineMedium">Molière.love</Text>
        <Text variant="bodySmall">
          Le français 🇫🇷 est la langue de Molière,
          mais depuis 400 ans ⚜️ le français a bien évolué. Voici les pièces de Molière en français MODERNE
        </Text>

        {plays.map((play) => (
          <Card
            key={play.play_key}
            onPress={() => handlePlayPress(play)}
          >
            <Card.Content>
              <Text variant="titleLarge">{play.title}</Text>
              <Text variant="bodySmall">{play.subtitle}</Text>
            </Card.Content>
          </Card>
        ))}
      </ScrollView>
    </Surface>
  );
}
