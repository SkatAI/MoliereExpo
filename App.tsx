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
import PlayPage from "./src/screens/PlayPage";
import ResumePage from "./src/screens/ResumePage";
import CharactersPage from "./src/screens/CharactersPage";
import ScenesPage from "./src/screens/ScenesPage";
import { Play } from "./src/types";
import { getDatabase } from "./src/services/database";
import { getAllPlays } from "./src/services/playService";
import { ThemeProvider, useThemeMode } from "./src/contexts/ThemeContext";
import { createScaledTheme } from "./src/utils/createScaledTheme";

type RootStackParamList = {
  Home: { plays: Play[] };
  Play: { play: Play; plays: Play[] };
  Resume: { play: Play; plays: Play[] };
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
    const subscription = Dimensions.addEventListener('change', ({ window, screen }) => {
      const isLandscape = window.width > window.height;
      console.log('🔄 Orientation change detected:', {
        isLandscape,
        windowSize: `${window.width}x${window.height}`,
        screenSize: `${screen.width}x${screen.height}`,
        timestamp: new Date().toISOString()
      });
    });

    // Log initial orientation
    const { width, height } = Dimensions.get('window');
    const isLandscape = width > height;
    console.log('📱 Initial orientation:', {
      isLandscape,
      windowSize: `${width}x${height}`,
      timestamp: new Date().toISOString()
    });

    return () => subscription?.remove();
  }, []);

  // Load fonts globally
  const [fontsLoaded] = useFonts({
    Merriweather: require("./assets/fonts/Merriweather-VariableFont_opsz.ttf"),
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
      console.log("Database initialized");

      // Load plays
      const existingPlays = await getAllPlays();
      setPlays(existingPlays);

      setIsLoading(false);
    } catch (err) {
      console.error("App initialization error:", err);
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
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen
          name="Home"
          component={HomePage}
          initialParams={{ plays }}
        />
        <Stack.Screen name="Play" component={PlayPage} />
        <Stack.Screen name="Resume" component={ResumePage} />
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
  const { isDark, fontSize, isDyslexicFont } = useThemeMode();

  const theme = useMemo(() => {
    return createScaledTheme(isDark, fontSize, isDyslexicFont);
  }, [isDark, fontSize, isDyslexicFont]);

  return (
    <PaperProvider theme={theme}>
      <AppContent />
    </PaperProvider>
  );
}
