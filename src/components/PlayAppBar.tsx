import React from "react";
import { View } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";
import { Appbar } from "react-native-paper";
import AutoScalingText from "./AutoScalingText";
import SettingsMenu from "./SettingsMenu";

interface PlayAppBarProps {
  title: string;
  insets?: EdgeInsets;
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
  insets,
}: PlayAppBarProps) {
  const headerStyle = insets ? { paddingTop: insets.top } : {};

  if (variant === "simple") {
    return (
      <Appbar.Header onLayout={onLayout} style={headerStyle}>
        {onBack && (
          <Appbar.Action
            icon="chevron-left"
            onPress={onBack}
            size={20}
            accessibilityLabel="Go back"
          />
        )}
        <View style={{ flex: 1, paddingHorizontal: 16 }}>
          <AutoScalingText variant="titleLarge" align="left">
            {title}
          </AutoScalingText>
        </View>
        <SettingsMenu />
      </Appbar.Header>
    );
  }

  if (variant === "loading") {
    return (
      <Appbar.Header
        onLayout={onLayout}
        style={[{ zIndex: 200, maxHeight: 48 }, headerStyle]}
      >
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            paddingLeft: 8,
          }}
        >
          <AutoScalingText variant="titleLarge" align="left">
            {title}
          </AutoScalingText>
        </View>

        <SettingsMenu />
      </Appbar.Header>
    );
  }

  if (variant === "navigation") {
    return (
      <Appbar.Header
        onLayout={onLayout}
        style={[{ zIndex: 200, maxHeight: 48 }, headerStyle]}
      >
        {onBack && (
          <Appbar.Action
            icon="chevron-left"
            onPress={onBack}
            size={24}
            accessibilityLabel="Go back"
          />
        )}
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            paddingRight: 8,
          }}
        >
          <AutoScalingText variant="titleLarge" align="left">
            {title}
          </AutoScalingText>
        </View>

        <SettingsMenu />
      </Appbar.Header>
    );
  }

  return null;
}
