import React, { useState } from "react";
import { View } from "react-native";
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
          justifyContent: "center",
          paddingVertical: 8,
          paddingHorizontal: 12,
          gap: 8,
        }}
      >
        <MaterialIcons
          name="book"
          size={isDyslexicFont ? 14 : 16}
          color={isDyslexicFont ? theme.colors.outline : theme.colors.primary}
          style={{ opacity: isDyslexicFont ? 0.4 : 1 }}
        />
        <Switch
          value={isDyslexicFont}
          onValueChange={() => {
            toggleDyslexicFont();
            setMenuVisible(false);
          }}
          style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
        />
        <MaterialIcons
          name="book"
          size={isDyslexicFont ? 20 : 16}
          color={isDyslexicFont ? theme.colors.primary : theme.colors.outline}
          style={{ opacity: isDyslexicFont ? 1 : 0.4 }}
        />
      </View>
    </Menu>
  );
  if (variant === "simple") {
    return (
      <Appbar.Header onLayout={onLayout}>
        {onBack && <Appbar.BackAction onPress={onBack} />}
        <Appbar.Content title={title} />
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
          <View style={{ paddingHorizontal: 8 }}>
            <Text variant="titleLarge">{title}</Text>
          </View>
        </View>

        <View style={{ flex: 1, alignItems: "flex-end" }}>
          <View style={{ margin: 4 }}>
            <SettingsMenu />
          </View>
        </View>
      </Appbar.Header>
    );
  }

  if (variant === "navigation") {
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
          {onPrevious && (
            <Appbar.Action
              icon="chevron-left"
              onPress={onPrevious}
              disabled={isPreviousDisabled}
              accessibilityLabel="Previous Scene"
              style={{ marginRight: 8 }}
            />
          )}

          <View style={{ paddingHorizontal: 8 }}>
            <Text variant="titleLarge">{title}</Text>
          </View>

          {onNext && (
            <Appbar.Action
              icon="chevron-right"
              onPress={onNext}
              disabled={isNextDisabled}
              accessibilityLabel="Next Scene"
              style={{ marginLeft: 8 }}
            />
          )}
        </View>

        <View style={{ flex: 1, alignItems: "flex-end" }}>
          <View style={{ margin: 4 }}>
            <SettingsMenu />
          </View>
        </View>
      </Appbar.Header>
    );
  }

  return null;
}
