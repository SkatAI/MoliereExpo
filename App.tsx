import "react-native-gesture-handler";
import React, { useEffect, useState, useMemo } from "react";
import { StatusBar } from "expo-status-bar";
import { Dimensions } from "react-native";
import { useFonts } from "expo-font";
import {
  PaperProvider,
  Surface,
  Text,
  ActivityIndicator,
  useTheme,
} from "react-native-paper";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import HomePage from "./src/screens/HomePage";
import PlayInfoPage from "./src/screens/PlayInfoPage";
import CharactersPage from "./src/screens/CharactersPage";
import ScenesPage from "./src/screens/ScenesPage";
import { Play } from "./src/types";
import { getDatabase } from "./src/services/database";
import { getAllPlays } from "./src/services/playService";
import { ThemeProvider, useThemeMode } from "./src/contexts/ThemeContext";
import { SnackbarProvider } from "./src/contexts/SnackbarContext";
import { createScaledTheme } from "./src/utils/createScaledTheme";
import {
  saveNavigationHistory,
  NavigationHistory,
} from "./src/services/storageService";

type RootStackParamList = {
  Home: { plays: Play[] };
  PlayInfo: { play: Play; plays: Play[] };
  Characters: { play: Play; plays: Play[] };
  Scenes: { play: Play; plays: Play[] };
};

const Stack = createStackNavigator<RootStackParamList>();

function LoadingScreen() {
  const theme = useTheme();
  return (
    <Surface>
      <ActivityIndicator size="large" />
      <Text variant="bodyLarge">Initializing Molière.love...</Text>
    </Surface>
  );
}

function ErrorScreen({ error }: { error: string }) {
  const theme = useTheme();
  return (
    <Surface>
      <Text variant="headlineSmall">Error</Text>
      <Text variant="bodyMedium">{error}</Text>
    </Surface>
  );
}

function AppContent() {
  const [plays, setPlays] = useState<Play[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isDark } = useThemeMode();

  // Add orientation change detection
  useEffect(() => {
    const subscription = Dimensions.addEventListener(
      "change",
      ({ window, screen }) => {
        const isLandscape = window.width > window.height;
      },
    );

    // Log initial orientation
    const { width, height } = Dimensions.get("window");
    const isLandscape = width > height;

    return () => subscription?.remove();
  }, []);

  // Load fonts globally
  const [fontsLoaded] = useFonts({
    Merriweather: require("./assets/fonts/Merriweather-VariableFont_opsz.ttf"),
    "Merriweather-Italic": require("./assets/fonts/Merriweather-Italic-VariableFont_opsz.ttf"),
    Inter: require("./assets/fonts/Inter-VariableFont_opsz.ttf"),
    "OpenDyslexic-Regular": require("./assets/fonts/OpenDyslexic-Regular.otf"),
    "OpenDyslexic-Bold": require("./assets/fonts/OpenDyslexic-Bold.otf"),
    "OpenDyslexic-Italic": require("./assets/fonts/OpenDyslexic-Italic.otf"),
  });

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Initialize database
      await getDatabase();

      // Load plays
      const existingPlays = await getAllPlays();
      setPlays(existingPlays);

      setIsLoading(false);
    } catch (err) {
      console.error("🏠 [App] App initialization error:", err);
      setError(err instanceof Error ? err.message : "Unknown error");
      setIsLoading(false);
    }
  };

  if (error) {
    return (
      <>
        <ErrorScreen error={error} />
        <StatusBar style={isDark ? "light" : "dark"} />
      </>
    );
  }

  if (isLoading || !fontsLoaded) {
    return (
      <>
        <LoadingScreen />
        <StatusBar style={isDark ? "light" : "dark"} />
      </>
    );
  }

  return (
    <NavigationContainer
      onStateChange={(state) => {
        if (!state) return;

        const currentRoute = state.routes[state.index];

        // Save navigation history for non-Home screens
        if (
          currentRoute.name !== "Home" &&
          (currentRoute.name === "PlayInfo" ||
            currentRoute.name === "Characters" ||
            currentRoute.name === "Scenes")
        ) {
          // Only save the play_key, not the entire play object
          const params = currentRoute.params as any;
          const history: NavigationHistory = {
            screen: currentRoute.name,
            params: {
              play_key: params?.play?.play_key,
            },
            timestamp: Date.now(),
          };
          saveNavigationHistory(history);
        }
      }}
    >
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen
          name="Home"
          component={HomePage}
          initialParams={{ plays }}
        />
        <Stack.Screen name="PlayInfo" component={PlayInfoPage} />
        <Stack.Screen name="Characters" component={CharactersPage} />
        <Stack.Screen name="Scenes" component={ScenesPage} />
      </Stack.Navigator>
      <StatusBar style={isDark ? "light" : "dark"} />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ThemedApp />
    </ThemeProvider>
  );
}

function ThemedApp() {
  const { isDark, fontSize, isDyslexicFont, isHighContrast } = useThemeMode();

  const theme = useMemo(() => {
    return createScaledTheme(isDark, fontSize, isDyslexicFont, isHighContrast);
  }, [isDark, fontSize, isDyslexicFont, isHighContrast]);

  return (
    <PaperProvider theme={theme}>
      <SnackbarProvider>
        <AppContent />
      </SnackbarProvider>
    </PaperProvider>
  );
}
