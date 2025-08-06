import React from "react";
import { Text, useTheme } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { Play } from "../types";
import { splitTextWithVerseReferences } from "../utils/verseReferenceParser";

type RootStackParamList = {
  Scenes: {
    play: Play;
    targetAct?: number;
    targetScene?: number;
    targetVerse?: number;
  };
};

interface ClickableTextProps {
  text: string;
  play: Play;
  variant?: "headlineSmall" | "titleLarge" | "bodyLarge" | "bodyMedium";
  style?: any;
  onNavigate?: () => void;
}

export default function ClickableText({
  text,
  play,
  variant = "bodyMedium",
  style,
  onNavigate,
}: ClickableTextProps) {
  const theme = useTheme();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const segments = splitTextWithVerseReferences(text);

  const handleReferenceClick = (act: number, scene: number, verse?: number) => {
    // Call onNavigate callback if provided (e.g., to close bottom sheet)
    onNavigate?.();

    // Navigate to Scenes screen with target act, scene, and optionally verse
    navigation.navigate("Scenes", {
      play,
      targetAct: act,
      targetScene: scene,
      targetVerse: verse,
    });
  };

  // If no verse references, just render plain text
  if (segments.every((seg) => !seg.isVerseReference)) {
    return (
      <Text variant={variant} style={style}>
        {text}
      </Text>
    );
  }

  // Render mixed content with clickable verse references
  return (
    <Text variant={variant} style={style}>
      {segments.map((segment, index) => {
        if (segment.isVerseReference && segment.reference) {
          return (
            <Text
              key={index}
              style={{
                color: theme.colors.primary,
                textDecorationLine: "underline",
              }}
              onPress={() =>
                handleReferenceClick(
                  segment.reference!.act,
                  segment.reference!.scene,
                  segment.reference!.verse,
                )
              }
              accessibilityRole="link"
              accessibilityLabel={segment.text}
              accessibilityHint={`Naviguer vers ${segment.text}`}
            >
              {segment.text}
            </Text>
          );
        }
        return <Text key={index}>{segment.text}</Text>;
      })}
    </Text>
  );
}
