import React from "react";
import { View } from "react-native";
import { ActivityIndicator, Text, useTheme } from "react-native-paper";
import { Verse } from "../types";
import { useFonts } from "expo-font";
interface VerseListProps {
  verses: Verse[];
  loading: boolean;
}

const VerseList: React.FC<VerseListProps> = ({ verses, loading }) => {
  const theme = useTheme();
  const [fontsLoaded] = useFonts({
    Merriweather: require("../../assets/fonts/Merriweather-VariableFont_opsz.ttf"),
    Inter: require("../../assets/fonts/Inter-VariableFont_opsz.ttf"),
  });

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

          <View>
            <Text
              variant="bodySmall"
              style={{
                fontFamily: "Merriweather",
                textAlign: "left",
                opacity: 0.7,
                lineHeight: 20,
                marginLeft: 64,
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
