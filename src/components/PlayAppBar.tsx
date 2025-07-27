import React, { useState } from "react";
import { View } from "react-native";
import { Appbar, Text, Menu, Divider } from "react-native-paper";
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
  const { isDark, toggleTheme, fontSize, toggleFontSize } = useThemeMode();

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
      <Menu.Item
        leadingIcon={() => (
          <Ionicons
            name={isDark ? "sunny" : "moon"}
            size={20}
            color={isDark ? "#FFA000" : "#1976D2"}
          />
        )}
        title={isDark ? "Light Mode" : "Dark Mode"}
        onPress={() => {
          toggleTheme();
          setMenuVisible(false);
        }}
      />
      <Divider />
      <Menu.Item
        leadingIcon={() => (
          <MaterialIcons name="format-size" size={20} color="#666" />
        )}
        title={`Font: ${fontSize === "medium" ? "Medium" : "Large"}`}
        onPress={() => {
          toggleFontSize();
          setMenuVisible(false);
        }}
      />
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
