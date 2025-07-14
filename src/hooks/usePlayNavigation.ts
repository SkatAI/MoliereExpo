import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Play } from '../types';

type RootStackParamList = {
  Home: { plays: Play[] };
  Play: { play: Play };
  Resume: { play: Play };
};

type NavigationProp = StackNavigationProp<RootStackParamList>;

export function usePlayNavigation(play?: Play) {
  const navigation = useNavigation<NavigationProp>();

  const handleTabChange = (value: string) => {
    if (!play) return;

    switch (value) {
      case 'presentation':
        navigation.navigate('Play', { play });
        break;
      case 'summary':
        navigation.navigate('Resume', { play });
        break;
      case 'characters':
        // TODO: Navigate to characters page when built
        console.log('Navigate to characters');
        break;
      case 'read':
        // TODO: Navigate to read page when built
        console.log('Navigate to read');
        break;
    }
  };

  const handleHomePress = () => {
    navigation.navigate('Home');
  };

  const handlePlayPress = (selectedPlay: Play) => {
    navigation.navigate('Play', { play: selectedPlay });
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