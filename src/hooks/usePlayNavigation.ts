import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Play } from '../types';

type RootStackParamList = {
  Home: { plays: Play[] };
  Play: { play: Play; plays: Play[] };
  Resume: { play: Play; plays: Play[] };
  Characters: { play: Play; plays: Play[] };
  Scenes: { play: Play; plays: Play[] };
};

type NavigationProp = StackNavigationProp<RootStackParamList>;

export function usePlayNavigation(plays: Play[], play?: Play) {
  const navigation = useNavigation<NavigationProp>();

  const handleTabChange = (value: string) => {
    if (!play) return;

    switch (value) {
      case 'presentation':
        navigation.navigate('Play', { play, plays });
        break;
      case 'summary':
        navigation.navigate('Resume', { play, plays });
        break;
      case 'characters':
        navigation.navigate('Characters', { play, plays });
        break;
      case 'read':
        navigation.navigate('Scenes', { play, plays });
        break;
    }
  };

  const handleHomePress = () => {
    navigation.navigate('Home', { plays });
  };

  const handlePlayPress = (selectedPlay: Play) => {
    navigation.navigate('Play', { play: selectedPlay, plays });
  };

  const handleSwipeNavigate = (page: 'presentation' | 'summary') => {
    handleTabChange(page);
  };

  return {
    handleTabChange,
    handleHomePress,
    handlePlayPress,
    handleSwipeNavigate,
  };
}