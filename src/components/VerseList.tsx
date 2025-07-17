import React from "react";
import { View } from "react-native";
import { ActivityIndicator, Text, useTheme } from "react-native-paper";
import { Verse } from "../types";

interface VerseListProps {
  verses: Verse[];
  loading: boolean;
}

const VerseList: React.FC<VerseListProps> = ({ verses, loading }) => {
  const theme = useTheme();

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

          <View style={{ marginBottom: 8 }}>
            <Text
              variant="bodyMedium"
              style={{
                fontFamily: "sans-serif",
                textAlign: "left",
                lineHeight: 20,
              }}
            >
              {verse.modern}
            </Text>
          </View>

          <View>
            <Text
              variant="bodyMedium"
              style={{
                fontFamily: "serif",
                fontStyle: "italic",
                textAlign: "right",
                opacity: 0.7,
                lineHeight: 20,
              }}
            >
              {verse.original}
            </Text>
          </View>
        </View>
      ))}
    </>
  );
};

export default VerseList;
