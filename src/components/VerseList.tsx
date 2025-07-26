import React, { useCallback } from "react";
import { View, TouchableOpacity, FlatList } from "react-native";
import { ActivityIndicator, Text, useTheme } from "react-native-paper";
import { Verse } from "../types";
import { useLimitedSet } from "../hooks/useLimitedState";
interface VerseListProps {
  verses: Verse[];
  loading: boolean;
}

const VerseList: React.FC<VerseListProps> = React.memo(
  ({ verses, loading }) => {
    const theme = useTheme();

    // Use limited state hooks to prevent memory leaks
    const expandedVerses = useLimitedSet<string>(100);
    const multiLineVerses = useLimitedSet<string>(100);

    const toggleExpanded = useCallback(
      (verseId: string | number) => {
        const id = verseId.toString();
        expandedVerses.toggle(id);
      },
      [expandedVerses],
    );

    const handleTextLayout = useCallback(
      (verseId: string | number, event: any) => {
        const id = verseId.toString();
        const { lines } = event.nativeEvent;
        if (lines.length > 2) {
          multiLineVerses.add(id);
        } else {
          multiLineVerses.remove(id);
        }
      },
      [multiLineVerses],
    );

    const renderVerseItem = useCallback(
      ({ item: verse, index }: { item: Verse; index: number }) => (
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
      ),
      [
        expandedVerses,
        multiLineVerses,
        theme.colors.primary,
        handleTextLayout,
        toggleExpanded,
      ],
    );

    // Memoize key extractor to prevent re-renders
    const keyExtractor = useCallback(
      (item: Verse, index: number) => item.id?.toString() || index.toString(),
      [],
    );

    // Memoize getItemLayout for performance
    const getItemLayout = useCallback(
      (_: any, index: number) => ({
        length: 100, // Approximate item height
        offset: 100 * index,
        index,
      }),
      [],
    );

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
      <FlatList
        data={verses}
        renderItem={({ item, index }) => renderVerseItem({ item, index })}
        keyExtractor={keyExtractor}
        getItemLayout={getItemLayout}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        updateCellsBatchingPeriod={100}
        windowSize={10}
        initialNumToRender={10}
        scrollEnabled={false}
      />
    );
  },
);

VerseList.displayName = "VerseList";

export default VerseList;
