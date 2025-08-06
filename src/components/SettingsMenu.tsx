import React, { useState } from "react";
import { View, TouchableOpacity } from "react-native";
import {
  Appbar,
  Text,
  Menu,
  Divider,
  useTheme,
  Switch,
} from "react-native-paper";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import * as Linking from "expo-linking";
import { useThemeMode } from "../contexts/ThemeContext";
import { useSnackbar } from "../contexts/SnackbarContext";
import { SNACKBAR_MESSAGES } from "../utils/snackbarMessages";

interface SettingsMenuProps {
  onMenuToggle?: (visible: boolean) => void;
  anchor?: React.ReactNode;
}

export default function SettingsMenu({
  onMenuToggle,
  anchor,
}: SettingsMenuProps) {
  const [menuVisible, setMenuVisible] = useState(false);
  const [focusedIcon, setFocusedIcon] = useState<string | null>(null);
  const {
    isDark,
    toggleTheme,
    fontSize,
    toggleFontSize,
    isDyslexicFont,
    toggleDyslexicFont,
    isHighContrast,
    toggleHighContrast,
  } = useThemeMode();
  const theme = useTheme();
  const { showSnackbar } = useSnackbar();

  const handleMenuVisibilityChange = (visible: boolean) => {
    setMenuVisible(visible);
    onMenuToggle?.(visible);
  };

  const handleLinkPress = async (url: string) => {
    try {
      await Linking.openURL(url);
      handleMenuVisibilityChange(false);
    } catch (error) {
      console.error("Failed to open URL:", error);
    }
  };

  const renderAnchor = () => {
    if (anchor && React.isValidElement(anchor)) {
      // Clone the anchor element and add the onPress handler
      return React.cloneElement(anchor, {
        onPress: () => handleMenuVisibilityChange(true),
      } as any);
    }
    return (
      <Appbar.Action
        icon="dots-vertical"
        onPress={() => handleMenuVisibilityChange(true)}
        accessibilityLabel="Settings"
      />
    );
  };

  return (
    <Menu
      visible={menuVisible}
      onDismiss={() => handleMenuVisibilityChange(false)}
      anchor={renderAnchor()}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          paddingVertical: 8,
          paddingHorizontal: 12,
          gap: 8,
        }}
      >
        {/* Moon icon - only clickable in light mode */}
        {!isDark ? (
          <TouchableOpacity
            onPress={() => {
              // Show message for the state we're changing TO
              showSnackbar(
                !isDark
                  ? SNACKBAR_MESSAGES.THEME_DARK
                  : SNACKBAR_MESSAGES.THEME_LIGHT,
              );
              toggleTheme();
              handleMenuVisibilityChange(false);
            }}
            onFocus={() => setFocusedIcon("moon")}
            onBlur={() => setFocusedIcon(null)}
            style={{
              padding: 4,
              borderRadius: 8,
              backgroundColor: "transparent",
              // Focus indicator
              ...(focusedIcon === "moon" && {
                borderWidth: 2,
                borderColor: theme.colors.primary,
                margin: -2, // Compensate for border
              }),
            }}
            activeOpacity={1}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons
              name="moon"
              size={24}
              color={(theme.colors as any).moonIcon}
              style={{ opacity: 1 }}
            />
          </TouchableOpacity>
        ) : (
          <Ionicons
            name="moon"
            size={16}
            color={(theme.colors as any).moonIcon}
            style={{ opacity: 0.4 }}
          />
        )}

        {/* Sun icon - only clickable in dark mode */}
        {isDark ? (
          <TouchableOpacity
            onPress={() => {
              // Show message for the state we're changing TO
              showSnackbar(
                !isDark
                  ? SNACKBAR_MESSAGES.THEME_DARK
                  : SNACKBAR_MESSAGES.THEME_LIGHT,
              );
              toggleTheme();
              handleMenuVisibilityChange(false);
            }}
            onFocus={() => setFocusedIcon("sun")}
            onBlur={() => setFocusedIcon(null)}
            style={{
              padding: 4,
              borderRadius: 8,
              backgroundColor: "transparent",
              // Focus indicator
              ...(focusedIcon === "sun" && {
                borderWidth: 2,
                borderColor: theme.colors.primary,
                margin: -2, // Compensate for border
              }),
            }}
            activeOpacity={1}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons
              name="sunny"
              size={24}
              color={(theme.colors as any).sunIcon}
              style={{ opacity: 1 }}
            />
          </TouchableOpacity>
        ) : (
          <Ionicons
            name="sunny"
            size={16}
            color={(theme.colors as any).sunIcon}
            style={{ opacity: 0.4 }}
          />
        )}
      </View>
      <Divider />
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          paddingVertical: 8,
          paddingHorizontal: 12,
          gap: 8,
        }}
      >
        {/* Medium font icon - only clickable in large font mode */}
        {fontSize === "large" ? (
          <TouchableOpacity
            onPress={() => {
              // Show message for the state we're changing TO (medium)
              showSnackbar(SNACKBAR_MESSAGES.FONT_SIZE_MEDIUM);
              toggleFontSize();
              handleMenuVisibilityChange(false);
            }}
            onFocus={() => setFocusedIcon("font-medium")}
            onBlur={() => setFocusedIcon(null)}
            style={{
              padding: 4,
              borderRadius: 8,
              backgroundColor: "transparent",
              // Focus indicator
              ...(focusedIcon === "font-medium" && {
                borderWidth: 2,
                borderColor: theme.colors.primary,
                margin: -2, // Compensate for border
              }),
            }}
            activeOpacity={0.3}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialIcons
              name="format-size"
              size={16}
              color={theme.colors.outline}
              style={{ opacity: 1 }}
            />
          </TouchableOpacity>
        ) : (
          <MaterialIcons
            name="format-size"
            size={16}
            color={theme.colors.primary}
            style={{ opacity: 0.4 }}
          />
        )}

        {/* Large font icon - only clickable in medium font mode */}
        {fontSize === "medium" ? (
          <TouchableOpacity
            onPress={() => {
              // Show message for the state we're changing TO (large)
              showSnackbar(SNACKBAR_MESSAGES.FONT_SIZE_LARGE);
              toggleFontSize();
              handleMenuVisibilityChange(false);
            }}
            onFocus={() => setFocusedIcon("font-large")}
            onBlur={() => setFocusedIcon(null)}
            style={{
              padding: 4,
              borderRadius: 8,
              backgroundColor: "transparent",
              // Focus indicator
              ...(focusedIcon === "font-large" && {
                borderWidth: 2,
                borderColor: theme.colors.primary,
                margin: -2, // Compensate for border
              }),
            }}
            activeOpacity={0.3}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialIcons
              name="format-size"
              size={24}
              color={theme.colors.outline}
              style={{ opacity: 1 }}
            />
          </TouchableOpacity>
        ) : (
          <MaterialIcons
            name="format-size"
            size={24}
            color={theme.colors.primary}
            style={{ opacity: 0.4 }}
          />
        )}
      </View>
      <Divider />
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          paddingVertical: 8,
          paddingHorizontal: 12,
          gap: 8,
        }}
      >
        {/* Eye icon - only clickable in high contrast mode */}
        {isHighContrast ? (
          <TouchableOpacity
            onPress={() => {
              // Show message for the state we're changing TO
              showSnackbar(
                !isHighContrast
                  ? SNACKBAR_MESSAGES.CONTRAST_HIGH
                  : SNACKBAR_MESSAGES.CONTRAST_NORMAL,
              );
              toggleHighContrast();
              handleMenuVisibilityChange(false);
            }}
            onFocus={() => setFocusedIcon("eye")}
            onBlur={() => setFocusedIcon(null)}
            style={{
              padding: 4,
              borderRadius: 8,
              backgroundColor: "transparent",
              // Focus indicator
              ...(focusedIcon === "eye" && {
                borderWidth: 2,
                borderColor: theme.colors.primary,
                margin: -2, // Compensate for border
              }),
            }}
            activeOpacity={1}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            accessibilityLabel="Activer la vue normale"
          >
            <Ionicons
              name="eye-outline"
              size={24}
              color={theme.colors.onSurface}
              style={{ opacity: 1 }}
            />
          </TouchableOpacity>
        ) : (
          <Ionicons
            name="eye-outline"
            size={16}
            color={theme.colors.onSurface}
            style={{ opacity: 0.4 }}
          />
        )}

        {/* Contrast icon - only clickable in normal contrast mode */}
        {!isHighContrast ? (
          <TouchableOpacity
            onPress={() => {
              // Show message for the state we're changing TO
              showSnackbar(
                !isHighContrast
                  ? SNACKBAR_MESSAGES.CONTRAST_HIGH
                  : SNACKBAR_MESSAGES.CONTRAST_NORMAL,
              );
              toggleHighContrast();
              handleMenuVisibilityChange(false);
            }}
            onFocus={() => setFocusedIcon("contrast")}
            onBlur={() => setFocusedIcon(null)}
            style={{
              padding: 4,
              borderRadius: 8,
              backgroundColor: "transparent",
              // Focus indicator
              ...(focusedIcon === "contrast" && {
                borderWidth: 2,
                borderColor: theme.colors.primary,
                margin: -2, // Compensate for border
              }),
            }}
            activeOpacity={1}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            accessibilityLabel="Activer le contraste élevé"
          >
            <Ionicons
              name="contrast"
              size={24}
              color={theme.colors.onSurface}
              style={{ opacity: 1 }}
            />
          </TouchableOpacity>
        ) : (
          <Ionicons
            name="contrast"
            size={16}
            color={theme.colors.onSurface}
            style={{ opacity: 0.4 }}
          />
        )}
      </View>
      <Divider />
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingVertical: 8,
          paddingHorizontal: 16,
        }}
      >
        <Text variant="bodyMedium" nativeID="dyslexic-label">
          Dyslexic
        </Text>
        <Switch
          value={isDyslexicFont}
          onValueChange={() => {
            // Show message for the state we're changing TO
            showSnackbar(
              !isDyslexicFont
                ? SNACKBAR_MESSAGES.DYSLEXIC_FONT_ON
                : SNACKBAR_MESSAGES.DYSLEXIC_FONT_OFF,
            );
            toggleDyslexicFont();
            handleMenuVisibilityChange(false);
          }}
          style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
          accessibilityLabelledBy="dyslexic-label"
        />
      </View>
      <Divider />
      <View
        style={{
          paddingVertical: 8,
          paddingHorizontal: 16,
        }}
      >
        <TouchableOpacity
          onPress={() =>
            handleLinkPress(
              "https://moliere.love/politique-confidentialite-ios.html",
            )
          }
          style={{
            alignItems: "center",
            paddingVertical: 4,
          }}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text
            variant="bodyMedium"
            style={{
              color: theme.colors.primary,
              textDecorationLine: "underline",
              textAlign: "center",
            }}
          >
            Confidentialité
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            handleLinkPress("https://moliere.love/contact_fr.html")
          }
          style={{
            alignItems: "center",
            paddingVertical: 4,
          }}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text
            variant="bodyMedium"
            style={{
              color: theme.colors.primary,
              textDecorationLine: "underline",
              textAlign: "center",
            }}
          >
            Contact
          </Text>
        </TouchableOpacity>
      </View>
    </Menu>
  );
}
