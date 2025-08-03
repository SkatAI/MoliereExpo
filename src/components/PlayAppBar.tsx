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
          icon="dots-horizontal"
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
        <Ionicons
          name="moon"
          size={20}
          color={(theme.colors as any).moonIcon}
          style={{ opacity: isDark ? 1 : 0.4 }}
        />
        <Switch
          value={!isDark}
          onValueChange={() => {
            toggleTheme();
            setMenuVisible(false);
          }}
          style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
        />
        <Ionicons
          name="sunny"
          size={20}
          color={(theme.colors as any).sunIcon}
          style={{ opacity: isDark ? 0.4 : 1 }}
        />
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
        <MaterialIcons
          name="format-size"
          size={fontSize === "medium" ? 20 : 16}
          color={
            fontSize === "medium" ? theme.colors.primary : theme.colors.outline
          }
          style={{ opacity: fontSize === "medium" ? 1 : 0.4 }}
        />
        <Switch
          value={fontSize === "large"}
          onValueChange={() => {
            toggleFontSize();
            setMenuVisible(false);
          }}
          style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
        />
        <MaterialIcons
          name="format-size"
          size={fontSize === "large" ? 24 : 18}
          color={
            fontSize === "large" ? theme.colors.primary : theme.colors.outline
          }
          style={{ opacity: fontSize === "large" ? 1 : 0.4 }}
        />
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
            icon="chevron-left-circle-outline"
            onPress={onBack}
            size={20}
          />
        )}
        <View style={{ flex: 1, paddingHorizontal: 16 }}>
          <AutoScalingText variant="titleLarge">{title}</AutoScalingText>
        </View>
        <SettingsMenu />
      </Appbar.Header>
    );
  }

  if (variant === "loading") {
    return (
      <Appbar.Header onLayout={onLayout} style={{ zIndex: 200, maxHeight: 48 }}>
        <View style={{ flex: 1 }} />

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            flex: 2,
          }}
        >
          <View style={{ paddingHorizontal: 8, flex: 1 }}>
            <AutoScalingText variant="titleLarge">{title}</AutoScalingText>
          </View>
        </View>

        <View style={{ flex: 1, alignItems: "flex-end" }}>
          <View
            style={{ flexDirection: "row", alignItems: "center", margin: 4 }}
          >
            {onToggleAllOriginal && textDisplayMode === "both" && (
              <TouchableOpacity
                onPress={onToggleAllOriginal}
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
                onPress={onToggleTextMode}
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
            icon="chevron-left-circle-outline"
            onPress={onBack}
            size={20}
          />
        )}
        {/* {onBack && <Appbar.BackAction onPress={onBack} size={20} />} */}
        <View style={{ flex: 1 }} />

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            flex: 2,
          }}
        >
          <View style={{ paddingHorizontal: 8, flex: 1 }}>
            <AutoScalingText variant="titleLarge">{title}</AutoScalingText>
          </View>
        </View>

        <View style={{ flex: 1, alignItems: "flex-end" }}>
          <View
            style={{ flexDirection: "row", alignItems: "center", margin: 4 }}
          >
            {onToggleAllOriginal && textDisplayMode === "both" && (
              <TouchableOpacity
                onPress={onToggleAllOriginal}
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
                onPress={onToggleTextMode}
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
