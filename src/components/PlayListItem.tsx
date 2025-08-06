import React from "react";
import { View, Image, TouchableOpacity } from "react-native";
import { Surface, Text } from "react-native-paper";
import { Play } from "../types";
import { getPlayImageSource } from "../assets/imageMap";

interface PlayListItemProps {
  play: Play;
  onPress: (play: Play) => void;
}

export default function PlayListItem({ play, onPress }: PlayListItemProps) {
  const imageSource = getPlayImageSource(play.play_key.toLowerCase());

  return (
    <TouchableOpacity
      onPress={() => onPress(play)}
      activeOpacity={0.7}
      style={{ marginBottom: 16, marginHorizontal: 16, marginTop: 16 }}
      accessibilityRole="button"
      accessibilityLabel={`${play.title}${play.subtitle ? `, ${play.subtitle}` : ""}`}
      accessibilityHint="Appuyer pour ouvrir cette pièce"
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
                height: 160,
              }}
              accessibilityElementsHidden={true}
            />
          )}
          <View
            style={{
              flex: 1,
              paddingLeft: 8,
              paddingRight: 8,
              justifyContent: "center",
            }}
          >
            <Text variant="titleMedium">{play.title}</Text>
            {play.subtitle && <Text variant="bodyMedium">{play.subtitle}</Text>}
          </View>
        </View>
      </Surface>
    </TouchableOpacity>
  );
}
