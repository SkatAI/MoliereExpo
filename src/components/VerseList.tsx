import React, {
  useCallback,
  useRef,
  forwardRef,
  useImperativeHandle,
} from "react";
import { View, TouchableOpacity, ScrollView } from "react-native";
import { ActivityIndicator, Text, useTheme } from "react-native-paper";
import { Verse } from "../types";
import { useLimitedSet } from "../hooks/useLimitedState";
import { useThemeMode } from "../contexts/ThemeContext";

interface VerseListProps {
  verses: Verse[];
  loading: boolean;
  highlightedVerseId?: number;
  parentScrollViewRef?: React.RefObject<ScrollView | null>;
  allOriginalExpanded?: boolean;
  onToggleAllOriginal?: () => void;
}

export interface VerseListRef {
  scrollToVerse: (verseId: number) => void;
}

const VerseList = forwardRef<VerseListRef, VerseListProps>(
  (
    {
      verses,
      loading,
      highlightedVerseId,
      parentScrollViewRef,
      allOriginalExpanded = false,
      onToggleAllOriginal,
    },
    ref,
  ) => {
    const theme = useTheme();
    const { isDyslexicFont } = useThemeMode();
    const originalNumberLines = 1;
    // Use limited state hooks to prevent memory leaks
    const expandedVerses = useLimitedSet<string>(100);
    const multiLineVerses = useLimitedSet<string>(100);

    // Refs for each verse to enable scrolling to specific verses
    const verseRefs = useRef<Map<number, View>>(new Map());

    // Expose scrollToVerse method to parent
    useImperativeHandle(
      ref,
      () => ({
        scrollToVerse: (verseId: number) => {
          const verseView = verseRefs.current.get(verseId);
          if (verseView && parentScrollViewRef?.current) {
            verseView.measureLayout(
              parentScrollViewRef.current as any,
              (x, y) => {
                parentScrollViewRef.current?.scrollTo({ y, animated: true });
              },
              () => {
                console.warn(`Could not measure verse ${verseId} position`);
              },
            );
          }
        },
      }),
      [parentScrollViewRef],
    );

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
        if (lines.length > originalNumberLines) {
          multiLineVerses.add(id);
        } else {
          multiLineVerses.remove(id);
        }
      },
      [multiLineVerses],
    );

    const renderVerseItem = useCallback(
      (verse: Verse, index: number) => {
        const isHighlighted = highlightedVerseId === verse.verse_id;
        return (
          <View
            key={verse.id || index}
            style={{
              marginBottom: 16,
              backgroundColor: isHighlighted
                ? theme.colors.primaryContainer
                : "transparent",
              borderRadius: isHighlighted ? 8 : 0,
              padding: isHighlighted ? 8 : 0,
            }}
            ref={(viewRef) => {
              if (viewRef && verse.verse_id) {
                verseRefs.current.set(verse.verse_id, viewRef);
              }
            }}
          >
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
                  textAlign: "left",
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
                  textAlign: "left",
                  opacity: 0,
                  lineHeight: 20,
                  position: "absolute",
                  left: 0,
                  right: 0,
                  zIndex: -1,
                  fontFamily: isDyslexicFont
                    ? "OpenDyslexic-Italic"
                    : "Merriweather",
                }}
              >
                {`${verse.original}`}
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
                    allOriginalExpanded ||
                    expandedVerses.has((verse.id || index).toString())
                      ? undefined
                      : originalNumberLines
                  }
                  style={{
                    textAlign: "left",
                    opacity: 0.7,
                    lineHeight: 20,
                    color: theme.colors.tertiary,
                    fontFamily: isDyslexicFont
                      ? "OpenDyslexic-Italic"
                      : "Merriweather",
                  }}
                >
                  {`        ${verse.original}`}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      },
      [
        expandedVerses,
        multiLineVerses,
        theme.colors.primary,
        theme.colors.tertiary,
        theme.colors.primaryContainer,
        highlightedVerseId,
        handleTextLayout,
        toggleExpanded,
        isDyslexicFont,
        allOriginalExpanded,
      ],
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
      <View>{verses.map((verse, index) => renderVerseItem(verse, index))}</View>
    );
  },
);

VerseList.displayName = "VerseList";

export default VerseList;
