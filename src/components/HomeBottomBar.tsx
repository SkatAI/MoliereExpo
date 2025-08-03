import React from "react";
import { View, TouchableOpacity, Alert } from "react-native";
import { Surface, useTheme } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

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

  const handleBookmarksPress = () => {
    Alert.alert(
      "Fonctionnalité à venir",
      "Les favoris seront bientôt disponibles !",
    );
  };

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
            onPress={handleBookmarksPress}
          >
            <Ionicons
              name="bookmark-outline"
              size={20}
              color={theme.colors.onSurfaceVariant}
            />
          </TouchableOpacity>
        </View>
      </Surface>
    </View>
  );
}
