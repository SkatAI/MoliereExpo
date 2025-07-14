import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Surface, Text, Card, Appbar } from 'react-native-paper';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { Play } from '../types';

type RootStackParamList = {
  Home: undefined;
  Play: { play: Play };
};

type PlayPageNavigationProp = StackNavigationProp<RootStackParamList, 'Play'>;
type PlayPageRouteProp = RouteProp<RootStackParamList, 'Play'>;

interface PlayPageProps {
  navigation: PlayPageNavigationProp;
  route: PlayPageRouteProp;
}

export default function PlayPage({ navigation, route }: PlayPageProps) {
  const { play } = route.params;

  return (
    <Surface style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={play.title} />
      </Appbar.Header>
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Text variant="headlineLarge" style={styles.title}>
          {play.title}
        </Text>
        
        {play.subtitle && (
          <Text variant="titleMedium" style={styles.subtitle}>
            {play.subtitle}
          </Text>
        )}
        
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="labelLarge" style={styles.sectionTitle}>Citation</Text>
            <Text variant="bodyLarge" style={styles.quote}>
              "{play.quote}"
            </Text>
          </Card.Content>
        </Card>
        
        {play.presentation && (
          <Card style={styles.card}>
            <Card.Content>
              <Text variant="labelLarge" style={styles.sectionTitle}>Présentation</Text>
              <Text variant="bodyMedium" style={styles.text}>
                {play.presentation}
              </Text>
            </Card.Content>
          </Card>
        )}
        
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="labelLarge" style={styles.sectionTitle}>Résumé</Text>
            <Text variant="bodyMedium" style={styles.text}>
              {play.summary}
            </Text>
          </Card.Content>
        </Card>
      </ScrollView>
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  title: {
    marginBottom: 8,
    color: '#1976d2',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    marginBottom: 24,
    textAlign: 'center',
    opacity: 0.8,
  },
  card: {
    marginBottom: 16,
  },
  sectionTitle: {
    marginBottom: 8,
    color: '#1976d2',
    fontWeight: 'bold',
  },
  quote: {
    fontStyle: 'italic',
    lineHeight: 24,
  },
  text: {
    lineHeight: 20,
  },
});