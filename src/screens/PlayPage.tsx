import React from "react";
import { ScrollView } from "react-native";
import { Surface, Text } from "react-native-paper";
import { StackScreenProps } from "@react-navigation/stack";
import { Play } from "../types";
import InfoCard from "../components/InfoCard";
import BottomBar from "../components/BottomBar";
import PlayAppBar from "../components/PlayAppBar";
import { usePlayNavigation } from "../hooks/usePlayNavigation";

type RootStackParamList = {
  Home: undefined;
  Play: { play: Play };
  Resume: { play: Play };
  Characters: { play: Play };
};

type PlayPageProps = StackScreenProps<RootStackParamList, "Play">;

export default function PlayPage({ navigation, route }: PlayPageProps) {
  const { play } = route.params;
  const { handleTabChange, handleHomePress } = usePlayNavigation(play);

  return (
    <Surface style={{ flex: 1 }}>
      <PlayAppBar
        title={play.title}
        variant="simple"
        onBack={() => navigation.goBack()}
        onSettings={() => {}}
      />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        contentInsetAdjustmentBehavior="automatic"
      >
        {play.subtitle && (
          <Text variant="titleSmall" style={{ marginBottom: 16 }}>
            {play.subtitle}
          </Text>
        )}

        {play.summary && (
          <InfoCard title="En quelques mots" content={play.summary} />
        )}

        {play.presentation && (
          <InfoCard title="Le contexte" content={play.presentation} />
        )}

        {play.quote && <InfoCard title="Citation" content={play.quote} />}
      </ScrollView>

      <BottomBar
        value="presentation"
        onValueChange={handleTabChange}
        onHomePress={handleHomePress}
      />
    </Surface>
  );
}
