import React from "react";
import { ScrollView, Image, Dimensions } from "react-native";
import { Surface, Text } from "react-native-paper";
import { StackScreenProps } from "@react-navigation/stack";
import { Play } from "../types";
import BottomBar from "../components/BottomBar";
import PlayAppBar from "../components/PlayAppBar";
import { usePlayNavigation } from "../hooks/usePlayNavigation";
import { getPlayImageSource } from "../assets/imageMap";

type RootStackParamList = {
  Home: undefined;
  Play: { play: Play };
  Resume: { play: Play };
  Characters: { play: Play };
};

type ResumePageProps = StackScreenProps<RootStackParamList, "Resume">;

export default function ResumePage({ navigation, route }: ResumePageProps) {
  const { play } = route.params;
  const { handleTabChange, handleHomePress } = usePlayNavigation(play);
  const imageSource = getPlayImageSource(play.play_key.toLowerCase());
  const screenWidth = Dimensions.get("window").width;

  return (
    <Surface style={{ flex: 1 }}>
      <PlayAppBar
        title={`${play.title} - Résumé`}
        variant="simple"
        onBack={() => navigation.goBack()}
        onSettings={() => {}}
      />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 32 }}
        contentInsetAdjustmentBehavior="automatic"
      >
        {imageSource && (
          <Image
            source={imageSource}
            style={{
              width: screenWidth,
              height: screenWidth * 0.8,
              resizeMode: "cover",
            }}
          />
        )}
        <Text
          style={{
            paddingHorizontal: 16,
            paddingTop: 16,
          }}
          variant="bodyMedium"
        >
          {play.detailed_summary || "Résumé non disponible"}
        </Text>
      </ScrollView>

      <BottomBar
        value="summary"
        onValueChange={handleTabChange}
        onHomePress={handleHomePress}
      />
    </Surface>
  );
}
