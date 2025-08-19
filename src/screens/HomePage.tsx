import React, { useState, useEffect } from "react";
import { FlatList, View } from "react-native";
import { Surface, Text, ActivityIndicator } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StackScreenProps } from "@react-navigation/stack";
import { Play } from "../types";
import { usePlayNavigation } from "../hooks/usePlayNavigation";
import { getAllPlays } from "../services/playService";
import { getNavigationHistory } from "../services/storageService";
import PlayListItem from "../components/PlayListItem";
import HomeBottomBar from "../components/HomeBottomBar";
import { useNavigationHistory } from "../hooks/useNavigationHistory";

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
  const [hasLastViewed, setHasLastViewed] = useState(false);
  const { handlePlayPress } = usePlayNavigation();
  const { navigateToLastViewed } = useNavigationHistory();
  const insets = useSafeAreaInsets();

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

    const checkLastViewed = async () => {
      const history = await getNavigationHistory();
      setHasLastViewed(!!history);
    };

    loadPlays();
    checkLastViewed();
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
    <View style={{ alignItems: "center", marginVertical: 16 }}>
      <View style={{ maxWidth: 800, width: "100%" }}>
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
          Depuis 400 ans, la langue de Molière a bien évolué.
          {"\n"}
          Voici la <Text style={{ fontWeight: "bold" }}>
            version moderne
          </Text>{" "}
          des pièces de Molière.
        </Text>
      </View>
    </View>
  );

  const renderItem = ({ item }: { item: Play }) => (
    <View style={{ alignItems: "center" }}>
      <View style={{ maxWidth: 800, width: "100%" }}>
        <PlayListItem play={item} onPress={handlePlayPress} />
      </View>
    </View>
  );

  return (
    <Surface style={{ flex: 1 }}>
      <FlatList
        data={plays}
        renderItem={renderItem}
        keyExtractor={(item) => item.play_key}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={{
          paddingTop: insets.top,
        }}
      />
      <HomeBottomBar
        onRestorePress={navigateToLastViewed}
        hasLastViewed={hasLastViewed}
      />
    </Surface>
  );
}
