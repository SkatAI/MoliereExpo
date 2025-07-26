import React, { useState, useEffect } from "react";
import { FlatList, View } from "react-native";
import { Surface, Text, ActivityIndicator } from "react-native-paper";
import { StackScreenProps } from "@react-navigation/stack";
import { Play } from "../types";
import { usePlayNavigation } from "../hooks/usePlayNavigation";
import { getAllPlays } from "../services/playService";
import PlayListItem from "../components/PlayListItem";

type RootStackParamList = {
  Home: { plays: Play[] };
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

  const renderHeader = () => (
    <View>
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
    </View>
  );

  const renderItem = ({ item }: { item: Play }) => (
    <PlayListItem play={item} onPress={handlePlayPress} />
  );

  return (
    <Surface style={{ flex: 1 }}>
      <FlatList
        data={plays}
        renderItem={renderItem}
        keyExtractor={(item) => item.play_key}
        ListHeaderComponent={renderHeader}
        contentInsetAdjustmentBehavior="automatic"
      />
    </Surface>
  );
}
