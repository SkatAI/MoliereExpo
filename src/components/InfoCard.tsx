import React, { useState } from 'react';
import { Card, Text, IconButton } from 'react-native-paper';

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
        <Text
          variant="bodyMedium"
          numberOfLines={isExpanded ? undefined : 4}
        >
          {content}
        </Text>
      </Card.Content>
      <Card.Actions style={{ justifyContent: 'flex-end' }}>
        <IconButton
          icon={isExpanded ? 'chevron-up' : 'chevron-down'}
          size={16}
          onPress={() => setIsExpanded(e => !e)}
          accessibilityLabel={isExpanded ? 'Voir moins' : 'Voir plus'}
        />
      </Card.Actions>
    </Card>
  );
}