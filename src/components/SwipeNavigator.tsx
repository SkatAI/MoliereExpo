import React from 'react';
import { View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { Play } from '../types';

interface SwipeNavigatorProps {
  children: React.ReactNode;
  play: Play;
  currentPage: 'presentation' | 'summary';
  onNavigate: (page: 'presentation' | 'summary') => void;
}

export default function SwipeNavigator({ 
  children, 
  play, 
  currentPage, 
  onNavigate 
}: SwipeNavigatorProps) {
  const swipeGesture = Gesture.Pan()
    .onEnd((event) => {
      const { translationX } = event;
      const threshold = 100;

      if (Math.abs(translationX) > threshold) {
        if (translationX > 0) {
          // Swipe right - go to presentation
          if (currentPage === 'summary') {
            onNavigate('presentation');
          }
        } else {
          // Swipe left - go to summary
          if (currentPage === 'presentation') {
            onNavigate('summary');
          }
        }
      }
    });

  return (
    <GestureDetector gesture={swipeGesture}>
      <View style={{ flex: 1 }}>
        {children}
      </View>
    </GestureDetector>
  );
}