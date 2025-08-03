import React, { useState } from "react";
import { TouchableOpacity } from "react-native";
import { Card, Text } from "react-native-paper";

interface InfoCardProps {
  title: string;
  content: string;
  num_lines?: number;
}

export default function InfoCard({
  title,
  content,
  num_lines = 2,
}: InfoCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card style={{ marginBottom: 16 }}>
      <Card.Content>
        <Text variant="titleMedium" style={{ marginBottom: 4 }}>
          {title}
        </Text>
        <TouchableOpacity onPress={() => setIsExpanded((e) => !e)}>
          <Text
            variant="bodyMedium"
            numberOfLines={isExpanded ? undefined : num_lines}
          >
            {content}
            {/* {!isExpanded && ' ⌄'} */}
          </Text>
        </TouchableOpacity>
      </Card.Content>
    </Card>
  );
}
