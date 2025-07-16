import React from "react";
import { ScrollView } from "react-native";
import { Surface, Text, Card } from "react-native-paper";
import { StackScreenProps } from "@react-navigation/stack";
import { Play } from "../types";
import { usePlayNavigation } from "../hooks/usePlayNavigation";

type RootStackParamList = {
  Home: { plays: Play[] };
  Play: { play: Play; plays: Play[] };
  Resume: { play: Play; plays: Play[] };
  Characters: { play: Play; plays: Play[] };
};

type HomePageProps = StackScreenProps<RootStackParamList, "Home">;

export default function HomePage({ navigation, route }: HomePageProps) {
  const { plays } = route.params;
  const { handlePlayPress } = usePlayNavigation(plays);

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
