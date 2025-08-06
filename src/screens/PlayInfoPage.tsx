import React, { useState } from "react";
import { ScrollView, Image, Dimensions, View } from "react-native";
import { Surface, Text } from "react-native-paper";
import { StackScreenProps } from "@react-navigation/stack";
import { Play } from "../types";
import InfoCard from "../components/InfoCard";
import BottomBar from "../components/BottomBar";
import PlayAppBar from "../components/PlayAppBar";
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
  const imageWidth = Math.min(600, screenWidth);
  const [hasHorizontalSpace, setHasHorizontalSpace] = useState(false);

  const handleImageLayout = (event: any) => {
    const { width } = event.nativeEvent.layout;
    setHasHorizontalSpace(width < screenWidth * 0.95);
  };

  return (
    <Surface style={{ flex: 1 }}>
      <PlayAppBar
        title={`${play.title}`}
        variant="simple"
        onBack={() => navigation.goBack()}
        onSettings={() => {}}
      />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 32, alignItems: "center" }}
        contentInsetAdjustmentBehavior="automatic"
      >
        <View style={{ maxWidth: 800, width: "100%" }}>
          {imageSource && (
            <View
              style={{
                alignItems: "center",
                marginBottom: hasHorizontalSpace ? 32 : 16,
                marginTop: hasHorizontalSpace ? 32 : 0,
              }}
            >
              <Image
                source={imageSource}
                onLayout={handleImageLayout}
                style={{
                  width: imageWidth,
                  height: imageWidth * 0.8,
                  maxWidth: 600,
                  resizeMode: "cover",
                }}
                accessibilityElementsHidden={true}
              />
            </View>
          )}

          {play.subtitle && (
            <View style={{ alignItems: "center", marginBottom: 16 }}>
              <Text
                variant="titleSmall"
                style={{ maxWidth: imageWidth, paddingHorizontal: 16 }}
              >
                {play.subtitle}
              </Text>
            </View>
          )}

          <View style={{ alignItems: "center" }}>
            <View
              style={{
                maxWidth: imageWidth,
                paddingHorizontal: 16,
                width: "100%",
              }}
            >
              {play.summary && (
                <InfoCard
                  title="En quelques mots"
                  content={play.summary}
                  play={play}
                />
              )}

              {play.detailed_summary && (
                <InfoCard
                  title="Le résumé complet"
                  content={play.detailed_summary}
                  play={play}
                />
              )}

              {play.presentation && (
                <InfoCard
                  title="Le contexte"
                  content={play.presentation}
                  play={play}
                />
              )}

              {play.quote && (
                <InfoCard title="Citation" content={play.quote} play={play} />
              )}
            </View>
          </View>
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
