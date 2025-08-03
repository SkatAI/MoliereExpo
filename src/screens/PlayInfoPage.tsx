import React from "react";
import { ScrollView, Image, Dimensions, View } from "react-native";
import { Surface, Text } from "react-native-paper";
import { StackScreenProps } from "@react-navigation/stack";
import { Play } from "../types";
import InfoCard from "../components/InfoCard";
import BottomBar from "../components/BottomBar";
import PlayAppBar from "../components/PlayAppBar";
import ClickableText from "../components/ClickableText";
import { usePlayNavigation } from "../hooks/usePlayNavigation";
import { getPlayImageSource } from "../assets/imageMap";

type RootStackParamList = {
  Home: undefined;
  PlayInfo: { play: Play };
  Characters: { play: Play };
};

type PlayInfoPageProps = StackScreenProps<RootStackParamList, "PlayInfo">;

export default function PlayInfoPage({ navigation, route }: PlayInfoPageProps) {
  const { play } = route.params;
  const { handleTabChange, handleHomePress } = usePlayNavigation(play);
  const imageSource = getPlayImageSource(play.play_key.toLowerCase());
  const screenWidth = Dimensions.get("window").width;

  return (
    <Surface style={{ flex: 1 }}>
      <PlayAppBar
        title={`${play.title} - Informations`}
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

        {play.detailed_summary && (
          <ClickableText
            text={play.detailed_summary}
            play={play}
            variant="bodyMedium"
            style={{
              paddingHorizontal: 16,
              paddingTop: 16,
              paddingBottom: 16,
            }}
          />
        )}

        {play.subtitle && (
          <Text
            variant="titleSmall"
            style={{ marginBottom: 16, paddingHorizontal: 16 }}
          >
            {play.subtitle}
          </Text>
        )}

        <View style={{ paddingHorizontal: 16 }}>
          {play.summary && (
            <InfoCard title="En quelques mots" content={play.summary} />
          )}

          {play.presentation && (
            <InfoCard title="Le contexte" content={play.presentation} />
          )}

          {play.quote && <InfoCard title="Citation" content={play.quote} />}
        </View>
      </ScrollView>

      <BottomBar
        value="presentation"
        onValueChange={handleTabChange}
        onHomePress={handleHomePress}
      />
    </Surface>
  );
}
