import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Surface, Text, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface BottomBarProps {
  value: string;
  onValueChange: (value: string) => void;
}

export default function BottomBar({ value, onValueChange }: BottomBarProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const buttons = [
    {
      value: 'presentation',
      label: 'Présentation',
    },
    {
      value: 'summary',
      label: 'Résumé',
    },
    {
      value: 'characters',
      label: 'Personnages',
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
        <View style={{ flexDirection: 'row' }}>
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