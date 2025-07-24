import React from "react";
import { View } from "react-native";
import { Appbar, Text, useTheme } from "react-native-paper";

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
  const theme = useTheme();

  if (variant === "simple") {
    return (
      <Appbar.Header onLayout={onLayout}>
        {onBack && <Appbar.BackAction onPress={onBack} />}
        <Appbar.Content title={title} />
        {onSettings && (
          <Appbar.Action
            icon="dots-horizontal"
            onPress={onSettings}
            accessibilityLabel="Settings"
          />
        )}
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
          {onSettings && (
            <Appbar.Action
              icon="dots-horizontal"
              onPress={onSettings}
              accessibilityLabel="Settings"
              style={{
                margin: 4,
              }}
            />
          )}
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
          {onSettings && (
            <Appbar.Action
              icon="dots-horizontal"
              onPress={onSettings}
              accessibilityLabel="Settings"
              style={{
                margin: 4,
              }}
            />
          )}
        </View>
      </Appbar.Header>
    );
  }

  return null;
}
