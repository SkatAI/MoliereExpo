import React, { useState } from "react";
import { View, TouchableOpacity } from "react-native";
import {
  ActivityIndicator,
  Text,
  useTheme,
  IconButton,
} from "react-native-paper";
import { Verse } from "../types";
import { useFonts } from "expo-font";
interface VerseListProps {
  verses: Verse[];
  loading: boolean;
}

const VerseList: React.FC<VerseListProps> = ({ verses, loading }) => {
  const theme = useTheme();
  const [expandedVerses, setExpandedVerses] = useState<Set<string>>(new Set());
  const [fontsLoaded] = useFonts({
    Merriweather: require("../../assets/fonts/Merriweather-VariableFont_opsz.ttf"),
    Inter: require("../../assets/fonts/Inter-VariableFont_opsz.ttf"),
  });

  const toggleExpanded = (verseId: string | number) => {
    const id = verseId.toString();
    setExpandedVerses((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingVertical: 32,
        }}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <>
      {verses.map((verse, index) => (
        <View key={verse.id || index} style={{ marginBottom: 16 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "baseline",
              marginBottom: 4,
            }}
          >
            <Text
              variant="bodySmall"
              style={{
                opacity: 0.4,
                marginRight: 8,
                minWidth: 24,
              }}
            >
              {verse.verse_id}
            </Text>
            <Text
              variant="titleSmall"
              style={{
                color: theme.colors.primary,
                fontWeight: "600",
              }}
            >
              {verse.char}
            </Text>
          </View>

          <View
            style={{
              flexDirection: "row",
              alignItems: "baseline",
              marginBottom: 8,
              marginLeft: 32,
            }}
          >
            <Text
              variant="bodyMedium"
              style={{
                fontFamily: "Inter",
                textAlign: "left",
                lineHeight: 20,
              }}
            >
              {verse.modern}
            </Text>
          </View>

          <View
            style={{
              marginLeft: 64,
              flexDirection: "row",
              alignItems: "flex-start",
            }}
          >
            <Text
              variant="bodySmall"
              numberOfLines={
                expandedVerses.has((verse.id || index).toString())
                  ? undefined
                  : 2
              }
              style={{
                fontFamily: "Merriweather",
                textAlign: "left",
                opacity: 0.7,
                lineHeight: 20,
                flex: 1,
                flexShrink: 1,
              }}
            >
              {verse.original}
            </Text>
            {verse.original.length > 100 && (
              <TouchableOpacity
                onPress={() => toggleExpanded(verse.id || index)}
                style={{ marginLeft: 4, marginTop: 8 }}
              >
                <IconButton
                  icon={
                    expandedVerses.has((verse.id || index).toString())
                      ? "close"
                      : "chevron-down"
                  }
                  size={16}
                  iconColor={theme.colors.primary}
                />
              </TouchableOpacity>
            )}
          </View>
        </View>
      ))}
    </>
  );
};

export default VerseList;
