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
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            accessibilityRole="button"
            accessibilityLabel="Accueil"
            accessibilityState={{ disabled: true, selected: true }}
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
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            accessibilityRole="button"
            accessibilityLabel="Reprendre la lecture"
            accessibilityHint="Retourner à la dernière scène consultée"
            accessibilityState={{ disabled: !hasLastViewed }}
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
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            accessibilityRole="link"
            accessibilityLabel="Instagram"
            accessibilityHint="Ouvrir la page Instagram de Molière"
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
                  hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                  accessibilityRole="button"
                  accessibilityLabel="Paramètres"
                  accessibilityHint="Ouvrir le menu des paramètres"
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
