import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { Play } from "../types";

type RootStackParamList = {
  Home: undefined;
  Play: { play: Play };
  Resume: { play: Play };
  Characters: { play: Play };
  Scenes: { play: Play };
};

type NavigationProp = StackNavigationProp<RootStackParamList>;

export function usePlayNavigation(play?: Play) {
  console.log(
    "🧭 [usePlayNavigation] Hook initialized with play:",
    play?.play_key,
  );
  const navigation = useNavigation<NavigationProp>();

  const handleTabChange = (value: string) => {
    console.log("🧭 [usePlayNavigation] handleTabChange called with:", value);
    if (!play) {
      console.log("🧭 [usePlayNavigation] No play provided, returning");
      return;
    }

    console.log(
      "🧭 [usePlayNavigation] Navigating to:",
      value,
      "for play:",
      play.play_key,
    );
    switch (value) {
      case "presentation":
        navigation.navigate("Play", { play });
        break;
      case "summary":
        navigation.navigate("Resume", { play });
        break;
      case "characters":
        navigation.navigate("Characters", { play });
        break;
      case "read":
        navigation.navigate("Scenes", { play });
        break;
    }
  };

  const handleHomePress = () => {
    console.log("🧭 [usePlayNavigation] handleHomePress called");
    navigation.navigate("Home");
  };

  const handlePlayPress = (selectedPlay: Play) => {
    console.log(
      "🧭 [usePlayNavigation] handlePlayPress called for play:",
      selectedPlay.play_key,
    );
    navigation.navigate("Scenes", { play: selectedPlay });
  };

  return {
    handleTabChange,
    handleHomePress,
    handlePlayPress,
  };
}
