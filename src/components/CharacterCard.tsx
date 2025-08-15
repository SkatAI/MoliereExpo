import React from "react";
import { View, Image } from "react-native";
import { Text, IconButton } from "react-native-paper";
import { Character, Play } from "../types";
import { getCharacterImageSource } from "../assets/imageMap";
import { getCharacterAltText } from "../utils/altTextDescriptions";
import ClickableText from "./ClickableText";

interface CharacterCardProps {
  character: Character;
  play?: Play;
  onClose?: () => void;
}

export default function CharacterCard({
  character,
  play,
  onClose,
}: CharacterCardProps) {
  const imageSource = getCharacterImageSource(character.slug);

  return (
    <View
      style={{ marginBottom: 32, position: "relative" }}
      accessible={true}
      accessibilityRole="text"
      accessibilityLabel={`Fiche du personnage ${character.name}`}
    >
        {onClose && (
          <IconButton
            icon="close-circle-outline"
            size={24}
            onPress={onClose}
            style={{
              position: "absolute",
              top: -8,
              right: -8,
              zIndex: 1,
            }}
            accessibilityLabel="Fermer la fiche"
          />
        )}
        {imageSource && (
          <View style={{ alignItems: "center", marginBottom: 8 }}>
            <Image
              source={imageSource}
              style={{
                width: 128,
                height: 128,
                borderRadius: 64,
              }}
              accessible={true}
              accessibilityLabel={getCharacterAltText(character.slug)}
            />
          </View>
        )}
        <Text
          variant="titleLarge"
          style={{ textAlign: "center", marginBottom: 0 }}
          accessibilityRole="header"
        >
          {character.name}
        </Text>
        <Text
          variant="bodyLarge"
          style={{ textAlign: "center", marginBottom: 8 }}
        >
          {character.bio}
        </Text>
        {play ? (
          <ClickableText
            text={character.long_bio}
            play={play}
            variant="bodyMedium"
            style={{ textAlign: "left", marginTop: 4, marginBottom: 8 }}
            onNavigate={onClose}
          />
        ) : (
          <Text
            variant="bodyMedium"
            style={{ textAlign: "left", marginTop: 4, marginBottom: 8 }}
          >
            {character.long_bio}
          </Text>
        )}
    </View>
  );
}
