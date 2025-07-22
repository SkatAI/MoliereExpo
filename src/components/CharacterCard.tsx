import React from "react";
import { View, Image } from "react-native";
import { Card, Text, IconButton } from "react-native-paper";
import { Character } from "../types";
import { getCharacterImageSource } from "../assets/characterImageMap";

interface CharacterCardProps {
  character: Character;
  isClosable?: boolean;
  onClose?: () => void;
}

export default function CharacterCard({
  character,
  isClosable = false,
  onClose,
}: CharacterCardProps) {
  const imageSource = getCharacterImageSource(character.slug);

  return (
    <Card style={{ marginBottom: 16 }}>
      <Card.Content style={{ position: "relative" }}>
        {isClosable && (
          <IconButton
            icon="close"
            size={20}
            onPress={onClose}
            accessibilityLabel="Fermer la fiche personnage"
            style={{
              position: "absolute",
              top: 8,
              right: 8,
              zIndex: 10,
              backgroundColor: "rgba(255,255,255,0.9)",
              borderRadius: 20,
            }}
          />
        )}
        {imageSource && (
          <View style={{ alignItems: "center", marginBottom: 12 }}>
            <Image
              source={imageSource}
              style={{
                width: 128,
                height: 128,
                borderRadius: 64,
              }}
            />
          </View>
        )}
        <Text
          variant="titleLarge"
          style={{ textAlign: "center", marginBottom: 2 }}
        >
          {character.name}
        </Text>
        <Text
          variant="bodyLarge"
          style={{ textAlign: "left", marginBottom: 2 }}
        >
          {character.bio}
        </Text>
        <Text
          variant="bodyMedium"
          style={{ textAlign: "left", marginBottom: 8 }}
        >
          {character.long_bio}
        </Text>
      </Card.Content>
    </Card>
  );
}
