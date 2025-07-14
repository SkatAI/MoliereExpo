import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Surface, Text, IconButton, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface BottomBarProps {
  value: string;
  onValueChange: (value: string) => void;
  onHomePress?: () => void;
}

export default function BottomBar({ value, onValueChange, onHomePress }: BottomBarProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const buttons = [
    {
      value: 'presentation',
      label: 'Préz.',
    },
    {
      value: 'summary',
      label: 'Récap',
    },
    {
      value: 'characters',
      label: 'Persos',
    },
    {
      value: 'read',
      label: 'Lire',
    },
  ];

  return (
    <View>
      <View style={{
        height: 1,
        backgroundColor: theme.colors.outline
      }} />
      <Surface style={{
        paddingBottom: insets.bottom,
        borderRadius: 0
      }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {/* Home Icon Button */}
          {onHomePress && (
            <>
              <TouchableOpacity
                style={{
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onPress={onHomePress}
              >
                <IconButton
                  icon="home"
                  size={20}
                  iconColor={theme.colors.primary}
                />
              </TouchableOpacity>
              <View style={{
                width: 1,
                backgroundColor: theme.colors.outline,
                opacity: 0.3,
                height: '60%',
              }} />
            </>
          )}

          {/* Navigation Buttons */}
          {buttons.map((button, index) => (
            <React.Fragment key={button.value}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  paddingVertical: 12,
                  backgroundColor: value === button.value
                    ? theme.colors.secondaryContainer
                    : 'transparent',
                }}
                onPress={() => onValueChange(button.value)}
              >
                <Text
                  variant="labelLarge"
                  style={{
                    textAlign: 'center',
                    color: value === button.value
                      ? theme.colors.onSecondaryContainer
                      : theme.colors.onSurface,
                  }}
                >
                  {button.label}
                </Text>
              </TouchableOpacity>
              {index < buttons.length - 1 && (
                <View style={{
                  width: 1,
                  backgroundColor: theme.colors.outline,
                  opacity: 0.3,
                }} />
              )}
            </React.Fragment>
          ))}
        </View>
      </Surface>
    </View>
  );
}