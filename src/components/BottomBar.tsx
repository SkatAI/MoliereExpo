import React from "react";
import { View, TouchableOpacity } from "react-native";
import { Surface, Text, useTheme } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

interface BottomBarProps {
  value: string;
  onValueChange: (value: string) => void;
  onHomePress?: () => void;
}

export default function BottomBar({
  value,
  onValueChange,
  onHomePress,
}: BottomBarProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const buttons = [
    {
      value: "read",
      label: "Texte",
      icon: "ticket-outline",
    },
    {
      value: "presentation",
      label: "Fiches",
      icon: "bulb-outline",
    },
    {
      value: "summary",
      label: "Résumé",
      icon: "document-text-outline",
    },
    {
      value: "characters",
      label: "Personnages",
      icon: "people-outline",
    },
  ];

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
          }}
        >
          {/* Home Icon Button */}
          {onHomePress && (
            <TouchableOpacity
              style={{
                flex: 1,
                paddingVertical: 8,
                alignItems: "center",
                justifyContent: "center",
              }}
              onPress={onHomePress}
            >
              <Ionicons
                name="home-outline"
                size={20}
                color={theme.colors.primary}
              />
            </TouchableOpacity>
          )}

          {/* Navigation Buttons */}
          {buttons.map((button, index) => {
            const isActive = value === button.value;
            return (
              <TouchableOpacity
                key={button.value}
                style={{
                  flex: 1,
                  paddingVertical: 8,
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onPress={() => onValueChange(button.value)}
              >
                <Ionicons
                  name={button.icon as any}
                  size={20}
                  color={isActive ? 'tomato' : 'gray'}
                />
              </TouchableOpacity>
            );
          })}
        </View>
      </Surface>
    </View>
  );
}
