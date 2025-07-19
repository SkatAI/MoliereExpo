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
  const navigation = useNavigation<NavigationProp>();

  const handleTabChange = (value: string) => {
    if (!play) return;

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
    navigation.navigate("Home");
  };

  const handlePlayPress = (selectedPlay: Play) => {
    navigation.navigate("Scenes", { play: selectedPlay });
  };

  return {
    handleTabChange,
    handleHomePress,
    handlePlayPress,
  };
}
