import { useNavigation } from "@react-navigation/native";
import {
  getNavigationHistory,
  NavigationHistory,
} from "../services/storageService";
import { getPlay } from "../services/playService";

export function useNavigationHistory() {
  const navigation = useNavigation();

  const getLastViewedPage = async (): Promise<NavigationHistory | null> => {
    try {
      return await getNavigationHistory();
    } catch (error) {
      console.error("Error getting last viewed page:", error);
      return null;
    }
  };

  const navigateToLastViewed = async () => {
    const history = await getLastViewedPage();
    if (history && navigation && history.params?.play_key) {
      console.log("Navigating to last viewed:", history);

      // Retrieve the full play object from the database
      const play = await getPlay(history.params.play_key);
      if (play) {
        (navigation as any).navigate(history.screen, { play });
      }
    }
  };

  return {
    getLastViewedPage,
    navigateToLastViewed,
  };
}
