import React, { useState } from "react";
import { View, Pressable } from "react-native";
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
          <Pressable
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
            style={({ pressed }) => ({
              padding: 4,
              borderRadius: 8,
              backgroundColor: "transparent",
              opacity: pressed ? 0.5 : 1,
              // Focus indicator
              ...(focusedIcon === "moon" && {
                borderWidth: 2,
                borderColor: theme.colors.primary,
                margin: -2, // Compensate for border
              }),
            })}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            accessibilityLabel="Switch to dark theme"
            android_ripple={{ borderless: true }}
          >
            <Ionicons
              name="moon"
              size={24}
              color={(theme.colors as any).moonIcon}
              style={{ opacity: 1 }}
            />
          </Pressable>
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
          <Pressable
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
            style={({ pressed }) => ({
              padding: 4,
              borderRadius: 8,
              backgroundColor: "transparent",
              opacity: pressed ? 0.5 : 1,
              // Focus indicator
              ...(focusedIcon === "sun" && {
                borderWidth: 2,
                borderColor: theme.colors.primary,
                margin: -2, // Compensate for border
              }),
            })}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            accessibilityLabel="Switch to light theme"
            android_ripple={{ borderless: true }}
          >
            <Ionicons
              name="sunny"
              size={24}
              color={(theme.colors as any).sunIcon}
              style={{ opacity: 1 }}
            />
          </Pressable>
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
          <Pressable
            onPress={() => {
              // Show message for the state we're changing TO (medium)
              showSnackbar(SNACKBAR_MESSAGES.FONT_SIZE_MEDIUM);
              toggleFontSize();
              handleMenuVisibilityChange(false);
            }}
            onFocus={() => setFocusedIcon("font-medium")}
            onBlur={() => setFocusedIcon(null)}
            style={({ pressed }) => ({
              padding: 4,
              borderRadius: 8,
              backgroundColor: "transparent",
              opacity: pressed ? 0.5 : 1,
              // Focus indicator
              ...(focusedIcon === "font-medium" && {
                borderWidth: 2,
                borderColor: theme.colors.primary,
                margin: -2, // Compensate for border
              }),
            })}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            accessibilityLabel="Switch to medium font size"
            android_ripple={{ borderless: true }}
          >
            <MaterialIcons
              name="format-size"
              size={16}
              color={theme.colors.outline}
              style={{ opacity: 1 }}
            />
          </Pressable>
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
          <Pressable
            onPress={() => {
              // Show message for the state we're changing TO (large)
              showSnackbar(SNACKBAR_MESSAGES.FONT_SIZE_LARGE);
              toggleFontSize();
              handleMenuVisibilityChange(false);
            }}
            onFocus={() => setFocusedIcon("font-large")}
            onBlur={() => setFocusedIcon(null)}
            style={({ pressed }) => ({
              padding: 4,
              borderRadius: 8,
              backgroundColor: "transparent",
              opacity: pressed ? 0.5 : 1,
              // Focus indicator
              ...(focusedIcon === "font-large" && {
                borderWidth: 2,
                borderColor: theme.colors.primary,
                margin: -2, // Compensate for border
              }),
            })}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            accessibilityLabel="Switch to large font size"
            android_ripple={{ borderless: true }}
          >
            <MaterialIcons
              name="format-size"
              size={24}
              color={theme.colors.outline}
              style={{ opacity: 1 }}
            />
          </Pressable>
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
          <Pressable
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
            style={({ pressed }) => ({
              padding: 4,
              borderRadius: 8,
              backgroundColor: "transparent",
              opacity: pressed ? 0.5 : 1,
              // Focus indicator
              ...(focusedIcon === "eye" && {
                borderWidth: 2,
                borderColor: theme.colors.primary,
                margin: -2, // Compensate for border
              }),
            })}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            accessibilityLabel="Activer la vue normale"
            android_ripple={{ borderless: true }}
          >
            <Ionicons
              name="eye-outline"
              size={24}
              color={theme.colors.onSurface}
              style={{ opacity: 1 }}
            />
          </Pressable>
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
          <Pressable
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
            style={({ pressed }) => ({
              padding: 4,
              borderRadius: 8,
              backgroundColor: "transparent",
              opacity: pressed ? 0.5 : 1,
              // Focus indicator
              ...(focusedIcon === "contrast" && {
                borderWidth: 2,
                borderColor: theme.colors.primary,
                margin: -2, // Compensate for border
              }),
            })}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            accessibilityLabel="Activer le contraste élevé"
            android_ripple={{ borderless: true }}
          >
            <Ionicons
              name="contrast"
              size={24}
              color={theme.colors.onSurface}
              style={{ opacity: 1 }}
            />
          </Pressable>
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
        <Pressable
          onPress={() =>
            handleLinkPress(
              "https://moliere.love/politique-confidentialite.html",
            )
          }
          style={({ pressed }) => ({
            alignItems: "center",
            paddingVertical: 4,
            opacity: pressed ? 0.5 : 1,
          })}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          accessibilityRole="link"
          accessibilityHint="Opens privacy policy in a web browser"
          android_ripple={{}}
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
        </Pressable>
        <Pressable
          onPress={() =>
            handleLinkPress("https://moliere.love/contact_fr.html")
          }
          style={({ pressed }) => ({
            alignItems: "center",
            paddingVertical: 4,
            opacity: pressed ? 0.5 : 1,
          })}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          accessibilityRole="link"
          accessibilityHint="Opens contact page in a web browser"
          android_ripple={{}}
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
