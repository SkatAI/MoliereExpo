import React, { useState, useEffect } from "react";
import { FlatList, View, Alert } from "react-native";
import {
  Surface,
  Text,
  ActivityIndicator,
  Button,
  Snackbar,
} from "react-native-paper";
import { StackScreenProps } from "@react-navigation/stack";
import { Play } from "../types";
import { usePlayNavigation } from "../hooks/usePlayNavigation";
import { getAllPlays } from "../services/playService";
import {
  clearAllStoredData,
  getNavigationHistory,
} from "../services/storageService";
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
  console.log("🏠 [HomePage] Component rendered");
  const [plays, setPlays] = useState<Play[]>([]);
  const [loading, setLoading] = useState(true);
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [hasLastViewed, setHasLastViewed] = useState(false);
  const { handlePlayPress } = usePlayNavigation();
  const { navigateToLastViewed } = useNavigationHistory();
  console.log("🏠 [HomePage] State:", {
    playsCount: plays.length,
    loading,
    showSnackbar,
    hasLastViewed,
  });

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
    <View style={{ alignItems: "center" }}>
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
          Depuis 400 ans, la langue de Molière a bien évolué. Voici la version
          moderne des pièces de Molière.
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

  const handleClearData = () => {
    Alert.alert(
      "Effacer toutes les données",
      "Êtes-vous sûr de vouloir effacer toutes les données stockées (positions de lecture, etc.) ?",
      [
        {
          text: "Annuler",
          style: "cancel",
        },
        {
          text: "Effacer",
          style: "destructive",
          onPress: async () => {
            await clearAllStoredData();
            setShowSnackbar(true);
            setHasLastViewed(false);
          },
        },
      ],
    );
  };

  const renderFooter = () => (
    <View style={{ alignItems: "center" }}>
      <View
        style={{
          maxWidth: 800,
          width: "100%",
          paddingVertical: 32,
          paddingHorizontal: 16,
        }}
      >
        <Button
          mode="contained"
          onPress={handleClearData}
          buttonColor="#d32f2f"
          textColor="white"
        >
          Effacer toutes les données stockées
        </Button>
        <Text
          variant="bodySmall"
          style={{ marginTop: 8, textAlign: "center", opacity: 0.6 }}
        >
          (Debug: Efface les positions de lecture sauvegardées)
        </Text>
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
        ListFooterComponent={renderFooter}
        contentInsetAdjustmentBehavior="automatic"
      />
      <HomeBottomBar
        onRestorePress={navigateToLastViewed}
        hasLastViewed={hasLastViewed}
      />
      <Snackbar
        visible={showSnackbar}
        onDismiss={() => setShowSnackbar(false)}
        duration={3000}
      >
        Toutes les données ont été effacées
      </Snackbar>
    </Surface>
  );
}
