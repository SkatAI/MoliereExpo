import React from "react";
import { View, TouchableOpacity } from "react-native";
import { Surface, Text, IconButton, useTheme } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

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
    },
    {
      value: "presentation",
      label: "Fiches",
    },
    {
      value: "summary",
      label: "Résumé",
    },
    {
      value: "characters",
      label: "Personnages",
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
            paddingRight: 16,
          }}
        >
          {/* Home Icon Button */}
          {onHomePress && (
            <>
              <TouchableOpacity
                style={{
                  paddingVertical: 8,
                  paddingHorizontal: 0,
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onPress={onHomePress}
              >
                <IconButton
                  icon="home"
                  size={16}
                  iconColor={theme.colors.primary}
                />
              </TouchableOpacity>
            </>
          )}

          {/* Navigation Buttons */}
          {buttons.map((button, index) => (
            <React.Fragment key={button.value}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  paddingVertical: 8,
                  backgroundColor:
                    value === button.value
                      ? theme.colors.secondaryContainer
                      : "transparent",
                }}
                onPress={() => onValueChange(button.value)}
              >
                <Text
                  variant="labelMedium"
                  style={{
                    textAlign: "center",
                    color:
                      value === button.value
                        ? theme.colors.onSecondaryContainer
                        : theme.colors.onSurface,
                  }}
                >
                  {button.label}
                </Text>
              </TouchableOpacity>
            </React.Fragment>
          ))}
        </View>
      </Surface>
    </View>
  );
}
