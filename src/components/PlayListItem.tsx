import React from "react";
import { View, Image, TouchableOpacity } from "react-native";
import { Surface, Text, useTheme } from "react-native-paper";
import { Play } from "../types";
import { getPlayImageSource } from "../assets/imageMap";

interface PlayListItemProps {
  play: Play;
  onPress: (play: Play) => void;
}

export default function PlayListItem({ play, onPress }: PlayListItemProps) {
  const theme = useTheme();
  const imageSource = getPlayImageSource(play.play_key.toLowerCase());

  return (
    <TouchableOpacity
      onPress={() => onPress(play)}
      activeOpacity={0.7}
      style={{ marginBottom: 16, marginHorizontal: 16, marginTop: 16 }}
    >
      <Surface style={{ borderRadius: 8, elevation: 2 }}>
        <View
          style={{ flexDirection: "row", overflow: "hidden", borderRadius: 8 }}
        >
          {imageSource && (
            <Image
              source={imageSource}
              style={{
                width: 120,
                height: 120,
              }}
            />
          )}
          <View style={{ flex: 1, paddingLeft: 16, justifyContent: "center" }}>
            <Text variant="titleMedium">{play.title}</Text>
            {play.subtitle && <Text variant="bodySmall">{play.subtitle}</Text>}
          </View>
        </View>
      </Surface>
    </TouchableOpacity>
  );
}
