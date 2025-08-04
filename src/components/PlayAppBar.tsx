import React, { useState } from "react";
import { View, TouchableOpacity } from "react-native";
import {
  Appbar,
  Text,
  Menu,
  Divider,
  useTheme,
  Switch,
} from "react-native-paper";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useThemeMode } from "../contexts/ThemeContext";
import { useSnackbar } from "../contexts/SnackbarContext";
import AutoScalingText from "./AutoScalingText";
import { TextDisplayMode } from "../types";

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
  const [menuVisible, setMenuVisible] = useState(false);
  const {
    isDark,
    toggleTheme,
    fontSize,
    toggleFontSize,
    isDyslexicFont,
    toggleDyslexicFont,
  } = useThemeMode();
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

  const SettingsMenu = () => (
    <Menu
      visible={menuVisible}
      onDismiss={() => setMenuVisible(false)}
      anchor={
        <Appbar.Action
          icon="dots-vertical"
          onPress={() => setMenuVisible(true)}
          accessibilityLabel="Settings"
        />
      }
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          paddingVertical: 8,
          paddingHorizontal: 12,
          gap: 8,
        }}
      >
        {/* Moon icon - only clickable in light mode */}
        {!isDark ? (
          <TouchableOpacity
            onPress={() => {
              toggleTheme();
              setMenuVisible(false);
            }}
            style={{
              padding: 4,
              borderRadius: 8,
              backgroundColor: "transparent",
            }}
            activeOpacity={0.3}
          >
            <Ionicons
              name="moon"
              size={16}
              color={(theme.colors as any).moonIcon}
              style={{ opacity: 0.4 }}
            />
          </TouchableOpacity>
        ) : (
          <Ionicons
            name="moon"
            size={24}
            color={(theme.colors as any).moonIcon}
            style={{ opacity: 1 }}
          />
        )}

        <Text
          variant="bodyMedium"
          style={{ opacity: 0.2, paddingHorizontal: 4 }}
        >
          |
        </Text>

        {/* Sun icon - only clickable in dark mode */}
        {isDark ? (
          <TouchableOpacity
            onPress={() => {
              toggleTheme();
              setMenuVisible(false);
            }}
            style={{
              padding: 4,
              borderRadius: 8,
              backgroundColor: "transparent",
            }}
            activeOpacity={0.3}
          >
            <Ionicons
              name="sunny"
              size={16}
              color={(theme.colors as any).sunIcon}
              style={{ opacity: 0.4 }}
            />
          </TouchableOpacity>
        ) : (
          <Ionicons
            name="sunny"
            size={24}
            color={(theme.colors as any).sunIcon}
            style={{ opacity: 1 }}
          />
        )}
      </View>
      <Divider />
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          paddingVertical: 8,
          paddingHorizontal: 12,
          gap: 8,
        }}
      >
        {/* Medium font icon - only clickable in large font mode */}
        {fontSize === "large" ? (
          <TouchableOpacity
            onPress={() => {
              toggleFontSize();
              setMenuVisible(false);
            }}
            style={{
              padding: 4,
              borderRadius: 8,
              backgroundColor: "transparent",
            }}
            activeOpacity={0.3}
          >
            <MaterialIcons
              name="format-size"
              size={16}
              color={theme.colors.outline}
              style={{ opacity: 0.4 }}
            />
          </TouchableOpacity>
        ) : (
          <MaterialIcons
            name="format-size"
            size={16}
            color={theme.colors.primary}
            style={{ opacity: 1 }}
          />
        )}

        <Text
          variant="bodyMedium"
          style={{ opacity: 0.2, paddingHorizontal: 4 }}
        >
          |
        </Text>

        {/* Large font icon - only clickable in medium font mode */}
        {fontSize === "medium" ? (
          <TouchableOpacity
            onPress={() => {
              toggleFontSize();
              setMenuVisible(false);
            }}
            style={{
              padding: 4,
              borderRadius: 8,
              backgroundColor: "transparent",
            }}
            activeOpacity={0.3}
          >
            <MaterialIcons
              name="format-size"
              size={24}
              color={theme.colors.outline}
              style={{ opacity: 0.4 }}
            />
          </TouchableOpacity>
        ) : (
          <MaterialIcons
            name="format-size"
            size={24}
            color={theme.colors.primary}
            style={{ opacity: 1 }}
          />
        )}
      </View>
      <Divider />
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingVertical: 8,
          paddingHorizontal: 16,
        }}
      >
        <Text variant="bodyMedium">Dyslexic</Text>
        <Switch
          value={isDyslexicFont}
          onValueChange={() => {
            toggleDyslexicFont();
            setMenuVisible(false);
          }}
          style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
        />
      </View>
    </Menu>
  );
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
                  showSnackbar(
                    allOriginalExpanded
                      ? "Les répliques originales sont repliées"
                      : "Les répliques originales sont affichées intégralement",
                  );
                }}
                accessibilityLabel={
                  allOriginalExpanded
                    ? "Collapse all original text"
                    : "Expand all original text"
                }
                style={{ padding: 8 }}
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
                  // Determine the next mode based on current mode
                  let nextMode: TextDisplayMode;
                  let message: string;
                  switch (textDisplayMode) {
                    case "both":
                      nextMode = "modern";
                      message = "Seule la version modernisée est affichée";
                      break;
                    case "modern":
                      nextMode = "original";
                      message = "Seul le texte ancien est affiché";
                      break;
                    case "original":
                      nextMode = "both";
                      message = "Les 2 versions du texte sont affichées";
                      break;
                  }
                  showSnackbar(message);
                }}
                accessibilityLabel={getTextModeLabel()}
                style={{ padding: 8 }}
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
                  showSnackbar(
                    allOriginalExpanded
                      ? "Les répliques originales sont repliées"
                      : "Les répliques originales sont affichées intégralement",
                  );
                }}
                accessibilityLabel={
                  allOriginalExpanded
                    ? "Collapse all original text"
                    : "Expand all original text"
                }
                style={{ padding: 8 }}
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
                  // Determine the next mode based on current mode
                  let nextMode: TextDisplayMode;
                  let message: string;
                  switch (textDisplayMode) {
                    case "both":
                      nextMode = "modern";
                      message = "Seule la version modernisée est affichée";
                      break;
                    case "modern":
                      nextMode = "original";
                      message = "Seul le texte ancien est affiché";
                      break;
                    case "original":
                      nextMode = "both";
                      message = "Les 2 versions du texte sont affichées";
                      break;
                  }
                  showSnackbar(message);
                }}
                accessibilityLabel={getTextModeLabel()}
                style={{ padding: 8 }}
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
