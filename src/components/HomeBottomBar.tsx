import React from "react";
import { View, TouchableOpacity, Linking } from "react-native";
import { Surface, useTheme } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import SettingsMenu from "./SettingsMenu";

interface HomeBottomBarProps {
  onRestorePress: () => void;
  hasLastViewed: boolean;
}

export default function HomeBottomBar({
  onRestorePress,
  hasLastViewed,
}: HomeBottomBarProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View>
      <View
        style={{
          height: 1,
          backgroundColor: theme.colors.outline,
        }}
      />
      <Surface
        style={{
          paddingBottom: insets.bottom,
          borderRadius: 0,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 16,
            paddingVertical: 8,
          }}
        >
          <TouchableOpacity
            style={{
              flex: 1,
              paddingVertical: 8,
              alignItems: "center",
              justifyContent: "center",
            }}
            disabled
          >
            <Ionicons name="home" size={20} color={theme.colors.primary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              flex: 1,
              paddingVertical: 8,
              alignItems: "center",
              justifyContent: "center",
            }}
            onPress={onRestorePress}
            disabled={!hasLastViewed}
          >
            <Ionicons
              name="refresh-outline"
              size={20}
              color={
                hasLastViewed
                  ? theme.colors.onSurfaceVariant
                  : theme.colors.surfaceVariant
              }
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              flex: 1,
              paddingVertical: 8,
              alignItems: "center",
              justifyContent: "center",
            }}
            onPress={() => {
              Linking.openURL("https://www.instagram.com/moliere.love/");
            }}
          >
            <Ionicons
              name="logo-instagram"
              size={20}
              color={theme.colors.onSurfaceVariant}
            />
          </TouchableOpacity>

          <View style={{ flex: 1 }}>
            <SettingsMenu
              anchor={
                <TouchableOpacity
                  style={{
                    paddingVertical: 8,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Ionicons
                    name="settings-outline"
                    size={20}
                    color={theme.colors.onSurfaceVariant}
                  />
                </TouchableOpacity>
              }
            />
          </View>
        </View>
      </Surface>
    </View>
  );
}
