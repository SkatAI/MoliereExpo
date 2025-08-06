import React from "react";
import { View, TouchableOpacity, AccessibilityInfo } from "react-native";
import { Appbar, useTheme } from "react-native-paper";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import AutoScalingText from "./AutoScalingText";
import SettingsMenu from "./SettingsMenu";
import { TextDisplayMode } from "../types";
import { useSnackbar } from "../contexts/SnackbarContext";
import { SNACKBAR_MESSAGES } from "../utils/snackbarMessages";

interface PlayAppBarProps {
  title: string;
  variant: "simple" | "navigation" | "loading";
  onBack?: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  onSettings?: () => void;
  isPreviousDisabled?: boolean;
  isNextDisabled?: boolean;
  onLayout?: (event: any) => void;
  allOriginalExpanded?: boolean;
  onToggleAllOriginal?: () => void;
  textDisplayMode?: TextDisplayMode;
  onToggleTextMode?: () => void;
}

export default function PlayAppBar({
  title,
  variant,
  onBack,
  onPrevious,
  onNext,
  onSettings,
  isPreviousDisabled = false,
  isNextDisabled = false,
  onLayout,
  allOriginalExpanded = false,
  onToggleAllOriginal,
  textDisplayMode = "both",
  onToggleTextMode,
}: PlayAppBarProps) {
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
  if (variant === "simple") {
    return (
      <Appbar.Header onLayout={onLayout}>
        {onBack && (
          <Appbar.Action
            icon="chevron-left"
            onPress={onBack}
            size={20}
            accessibilityLabel="Go back"
          />
        )}
        <View style={{ flex: 1, paddingHorizontal: 16 }}>
          <AutoScalingText variant="titleLarge" align="left">
            {title}
          </AutoScalingText>
        </View>
        <SettingsMenu />
      </Appbar.Header>
    );
  }

  if (variant === "loading") {
    return (
      <Appbar.Header onLayout={onLayout} style={{ zIndex: 200, maxHeight: 48 }}>
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            paddingLeft: 8,
          }}
        >
          <AutoScalingText variant="titleLarge" align="left">
            {title}
          </AutoScalingText>
        </View>

        <View style={{ alignItems: "flex-end" }}>
          <View
            style={{ flexDirection: "row", alignItems: "center", margin: 4 }}
          >
            {onToggleAllOriginal && textDisplayMode === "both" && (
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
            {onToggleTextMode && (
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
            )}

            <SettingsMenu />
          </View>
        </View>
      </Appbar.Header>
    );
  }

  if (variant === "navigation") {
    return (
      <Appbar.Header onLayout={onLayout} style={{ zIndex: 200, maxHeight: 48 }}>
        {onBack && (
          <Appbar.Action
            icon="chevron-left"
            onPress={onBack}
            size={24}
            accessibilityLabel="Go back"
          />
        )}
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            paddingRight: 8,
          }}
        >
          <AutoScalingText variant="titleLarge" align="left">
            {title}
          </AutoScalingText>
        </View>

        <View style={{ alignItems: "flex-end" }}>
          <View
            style={{ flexDirection: "row", alignItems: "center", margin: 4 }}
          >
            {onToggleAllOriginal && textDisplayMode === "both" && (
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
            {onToggleTextMode && (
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
            )}
            <SettingsMenu />
          </View>
        </View>
      </Appbar.Header>
    );
  }

  return null;
}
