import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { Card, Text } from 'react-native-paper';

interface InfoCardProps {
  title: string;
  content: string;
}

export default function InfoCard({ title, content }: InfoCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card style={{ marginBottom: 16 }}>
      <Card.Content>
        <Text variant="labelLarge" style={{ marginBottom: 4 }}>{title}</Text>
        <TouchableOpacity onPress={() => setIsExpanded(e => !e)}>
          <Text variant="bodyMedium" numberOfLines={isExpanded ? undefined : 4}>
            {content}
            {/* {!isExpanded && ' ⌄'} */}
          </Text>
        </TouchableOpacity>
      </Card.Content>
    </Card>
  );
}