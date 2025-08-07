import React, { useState } from "react";
import { View, TouchableOpacity } from "react-native";
import { Surface, useTheme } from "react-native-paper";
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
  const [focusedButton, setFocusedButton] = useState<string | null>(null);
  const [homeButtonFocused, setHomeButtonFocused] = useState(false);

  const buttons = [
    {
      value: "read",
      label: "Texte",
      iconOutline: "ticket-outline",
      iconFilled: "ticket",
    },
    {
      value: "presentation",
      label: "Fiches",
      iconOutline: "documents-outline",
      iconFilled: "documents",
    },
    {
      value: "characters",
      label: "Personnages",
      iconOutline: "people-outline",
      iconFilled: "people",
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
                borderRadius: 8,
                // Focus indicator using outline-style approach
                ...(homeButtonFocused && {
                  shadowColor: theme.colors.primary,
                  shadowOffset: { width: 0, height: 0 },
                  shadowOpacity: 1,
                  shadowRadius: 0,
                  elevation: 0,
                  borderWidth: 2,
                  borderColor: theme.colors.primary,
                  // Compensate border with negative margin to preserve layout
                  marginHorizontal: -2,
                }),
              }}
              onPress={onHomePress}
              onFocus={() => setHomeButtonFocused(true)}
              onBlur={() => setHomeButtonFocused(false)}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
              accessibilityRole="button"
              accessibilityLabel="Retour à l'accueil"
              accessibilityHint="Revenir à la liste des pièces"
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
                  borderRadius: 8,
                  // Focus indicator using layout-safe approach
                  ...(focusedButton === button.value && {
                    borderWidth: 2,
                    borderColor: theme.colors.primary,
                    // Compensate border with negative margin to preserve layout
                    marginHorizontal: -2,
                  }),
                }}
                onPress={() => onValueChange(button.value)}
                onFocus={() => setFocusedButton(button.value)}
                onBlur={() => setFocusedButton(null)}
                hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                accessibilityRole="tab"
                accessibilityLabel={button.label}
                accessibilityState={{ selected: isActive }}
                accessibilityHint={`Afficher ${button.label.toLowerCase()}`}
              >
                <Ionicons
                  name={
                    (isActive ? button.iconFilled : button.iconOutline) as any
                  }
                  size={20}
                  color={
                    isActive
                      ? theme.colors.primary
                      : theme.colors.onSurfaceVariant
                  }
                />
              </TouchableOpacity>
            );
          })}
        </View>
      </Surface>
    </View>
  );
}
