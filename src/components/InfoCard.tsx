import React from 'react';
import { Card, Text } from 'react-native-paper';

interface InfoCardProps {
  title: string;
  content: string;
}

export default function InfoCard({ title, content }: InfoCardProps) {
  return (
    <Card style={{  marginBottom: 32 }}>
      <Card.Content>
        <Text variant="labelLarge">{title}</Text>
        <Text variant="bodyMedium">{content}</Text>
      </Card.Content>
    </Card>
  );
}