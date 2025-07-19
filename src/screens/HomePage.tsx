import React, { useState, useEffect } from "react";
import { ScrollView } from "react-native";
import { Surface, Text, Card, ActivityIndicator } from "react-native-paper";
import { StackScreenProps } from "@react-navigation/stack";
import { Play } from "../types";
import { usePlayNavigation } from "../hooks/usePlayNavigation";
import { getAllPlays } from "../services/playService";

type RootStackParamList = {
  Home: undefined;
  Play: { play: Play };
  Resume: { play: Play };
  Characters: { play: Play };
};

type HomePageProps = StackScreenProps<RootStackParamList, "Home">;

export default function HomePage({ navigation, route }: HomePageProps) {
  const [plays, setPlays] = useState<Play[]>([]);
  const [loading, setLoading] = useState(true);
  const { handlePlayPress } = usePlayNavigation();

  useEffect(() => {
    const loadPlays = async () => {
      try {
        const allPlays = await getAllPlays();
        setPlays(allPlays);
      } catch (error) {
        console.error("Error loading plays:", error);
      } finally {
        setLoading(false);
      }
    };

    loadPlays();
  }, []);

  if (loading) {
    return (
      <Surface
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      >
        <ActivityIndicator size="large" />
      </Surface>
    );
  }

  return (
    <Surface style={{ flex: 1 }}>
      <ScrollView contentInsetAdjustmentBehavior="automatic">
        <Text
          variant="headlineMedium"
          style={{ marginHorizontal: 8, textAlign: "center" }}
        >
          ❤️❤️ Molière ❤️❤️
        </Text>
        <Text
          variant="bodyMedium"
          style={{ marginHorizontal: 8, marginBottom: 16, textAlign: "center" }}
        >
          Depuis 400 ans, la langue de Molière a bien évolué. Voici la version
          moderne des pièces de Molière.
        </Text>

        {plays.map((play) => (
          <Card
            key={play.play_key}
            onPress={() => handlePlayPress(play)}
            style={{ marginBottom: 16, marginHorizontal: 8 }}
          >
            <Card.Content>
              <Text variant="titleMedium">{play.title}</Text>
              <Text variant="bodySmall">{play.subtitle}</Text>
            </Card.Content>
          </Card>
        ))}
      </ScrollView>
    </Surface>
  );
}
