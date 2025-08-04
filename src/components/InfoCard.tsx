import React, { useState } from "react";
import { TouchableOpacity, View } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { Ionicons } from "@expo/vector-icons";
import ClickableText from "./ClickableText";
import { Play } from "../types";

interface InfoCardProps {
  title: string;
  content: string;
  play: Play;
  num_lines?: number;
}

export default function InfoCard({
  title,
  content,
  play,
  num_lines = 2,
}: InfoCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const theme = useTheme();

  return (
    <View style={{ marginBottom: 16 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <TouchableOpacity
          onPress={() => setIsExpanded((e) => !e)}
          style={{ flex: 1, flexDirection: "row", alignItems: "center" }}
        >
          <Ionicons
            name="arrow-forward-outline"
            size={20}
            color={theme.colors.onSurface}
            style={{ marginRight: 8 }}
          />
          <Text
            variant="titleMedium"
            style={{ marginBottom: 4, color: theme.colors.primary }}
          >
            {title}
          </Text>
        </TouchableOpacity>
        {isExpanded && (
          <TouchableOpacity onPress={() => setIsExpanded(false)}>
            <Ionicons
              name="close-outline"
              size={24}
              color={theme.colors.onSurface}
            />
          </TouchableOpacity>
        )}
      </View>
      {isExpanded && (
        <ClickableText
          text={content}
          play={play}
          variant="bodyMedium"
          style={{ paddingLeft: 16 }}
        />
      )}
    </View>
  );
}
