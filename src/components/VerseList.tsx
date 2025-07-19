import React, { useState } from "react";
import { View, TouchableOpacity } from "react-native";
import { ActivityIndicator, Text, useTheme } from "react-native-paper";
import { Verse } from "../types";
import { useFonts } from "expo-font";
interface VerseListProps {
  verses: Verse[];
  loading: boolean;
}

const VerseList: React.FC<VerseListProps> = ({ verses, loading }) => {
  const theme = useTheme();
  const [expandedVerses, setExpandedVerses] = useState<Set<string>>(new Set());
  const [multiLineVerses, setMultiLineVerses] = useState<Set<string>>(
    new Set(),
  );
  useFonts({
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

  const handleTextLayout = (verseId: string | number, event: any) => {
    const id = verseId.toString();
    const { lines } = event.nativeEvent;
    if (lines.length > 2) {
      setMultiLineVerses((prev) => new Set(prev).add(id));
    } else {
      setMultiLineVerses((prev) => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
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

          <View style={{ marginLeft: 64 }}>
            {/* Hidden text to measure full length */}
            <Text
              variant="bodySmall"
              onTextLayout={(event) =>
                handleTextLayout(verse.id || index, event)
              }
              style={{
                fontFamily: "Merriweather",
                textAlign: "left",
                opacity: 0,
                lineHeight: 20,
                position: "absolute",
                left: 0,
                right: 0,
                zIndex: -1,
              }}
            >
              {verse.original}
            </Text>

            <TouchableOpacity
              onPress={() =>
                multiLineVerses.has((verse.id || index).toString()) &&
                toggleExpanded(verse.id || index)
              }
              disabled={!multiLineVerses.has((verse.id || index).toString())}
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
                }}
              >
                {verse.original}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </>
  );
};

export default VerseList;
