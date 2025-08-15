import React from "react";
import { View, TouchableOpacity, AccessibilityInfo } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { TextDisplayMode } from "../types";
import { useSnackbar } from "../contexts/SnackbarContext";
import { SNACKBAR_MESSAGES } from "../utils/snackbarMessages";
import { toRoman } from "../utils/romanNumerals";

interface SceneHeaderProps {
  act: number;
  scene: number;
  allOriginalExpanded: boolean;
  onToggleAllOriginal: () => void;
  textDisplayMode: TextDisplayMode;
  onToggleTextMode: () => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
}

export default function SceneHeader({
  act,
  scene,
  allOriginalExpanded,
  onToggleAllOriginal,
  textDisplayMode,
  onToggleTextMode,
  isFullscreen = false,
  onToggleFullscreen,
}: SceneHeaderProps) {
  const theme = useTheme();
  const { showSnackbar } = useSnackbar();

  const getTextModeIcon = () => {
    switch (textDisplayMode) {
      case "both":
        return "vertical-align-center";
      case "modern":
        return "vertical-align-top";
      case "original":
        return "vertical-align-bottom";
    }
  };

  const getTextModeLabel = () => {
    switch (textDisplayMode) {
      case "both":
        return "Show both texts";
      case "modern":
        return "Show modern text only";
      case "original":
        return "Show original text only";
    }
  };

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 8,
      }}
    >
      <Text
        variant="titleLarge"
        style={{
          color: theme.colors.primary,
          flex: 1,
        }}
      >
        Acte {toRoman(act)} scène {scene}
      </Text>

      <View style={{ flexDirection: "row", alignItems: "center" }}>
        {textDisplayMode === "both" && (
          <TouchableOpacity
            onPress={() => {
              onToggleAllOriginal();
              // Show snackbar feedback
              const message = allOriginalExpanded
                ? SNACKBAR_MESSAGES.COLLAPSE_ALL_ORIGINAL
                : SNACKBAR_MESSAGES.EXPAND_ALL_ORIGINAL;
              showSnackbar(message);
            }}
            accessibilityLabel={
              allOriginalExpanded
                ? "Collapse all original text"
                : "Expand all original text"
            }
            style={{ padding: 8 }}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons
              name={
                allOriginalExpanded
                  ? "chevron-collapse-outline"
                  : "chevron-expand-outline"
              }
              size={20}
              color={theme.colors.onSurface}
            />
          </TouchableOpacity>
        )}

        <TouchableOpacity
          onPress={() => {
            onToggleTextMode();

            // Determine next mode and messages
            const nextMode =
              textDisplayMode === "both"
                ? "modern"
                : textDisplayMode === "modern"
                  ? "original"
                  : "both";

            // Show snackbar message (visual feedback)
            const snackbarMessage =
              nextMode === "both"
                ? SNACKBAR_MESSAGES.TEXT_MODE_BOTH
                : nextMode === "modern"
                  ? SNACKBAR_MESSAGES.TEXT_MODE_MODERN
                  : SNACKBAR_MESSAGES.TEXT_MODE_ORIGINAL;
            showSnackbar(snackbarMessage);

            // Announce for screen readers (audio feedback)
            const announcement =
              nextMode === "both"
                ? "Affichage des deux textes"
                : nextMode === "modern"
                  ? "Affichage du texte moderne uniquement"
                  : "Affichage du texte original uniquement";
            AccessibilityInfo.announceForAccessibility(announcement);
          }}
          accessibilityLabel={getTextModeLabel()}
          style={{ padding: 8 }}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <MaterialIcons
            name={getTextModeIcon()}
            size={20}
            color={theme.colors.onSurface}
          />
        </TouchableOpacity>

        {onToggleFullscreen && (
          <TouchableOpacity
            onPress={onToggleFullscreen}
            accessibilityLabel={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            style={{ padding: 8 }}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isFullscreen ? "contract-outline" : "expand-outline"}
              size={20}
              color={theme.colors.onSurface}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
