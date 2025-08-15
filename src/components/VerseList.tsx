import React, {
  useCallback,
  useRef,
  forwardRef,
  useImperativeHandle,
} from "react";
import { View, TouchableOpacity, ScrollView } from "react-native";
import { ActivityIndicator, Text, useTheme } from "react-native-paper";
import { Verse, TextDisplayMode } from "../types";
import { useLimitedSet } from "../hooks/useLimitedState";
import { useThemeMode } from "../contexts/ThemeContext";

interface VerseListProps {
  verses: Verse[];
  loading: boolean;
  highlightedVerseId?: number;
  parentScrollViewRef?: React.RefObject<ScrollView | null>;
  allOriginalExpanded?: boolean;
  onToggleAllOriginal?: () => void;
  textDisplayMode?: TextDisplayMode;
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
      textDisplayMode = "both",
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
            accessible={true}
            accessibilityRole="text"
            accessibilityLabel={`Vers ${verse.verse_id}, ${verse.char}: ${verse.modern}`}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "baseline",
                justifyContent: "space-between",
                marginBottom: 4,
              }}
            >
              <Text
                variant="titleSmall"
                style={{
                  color: theme.colors.primary,
                  fontWeight: "600",
                }}
                accessibilityRole="text"
                accessibilityLabel={`Personnage: ${verse.char}`}
              >
                {verse.char}
              </Text>
              <Text
                variant="bodySmall"
                style={{
                  opacity: 0.2,
                }}
                accessibilityElementsHidden={true}
              >
                {verse.verse_id}
              </Text>
            </View>

            {textDisplayMode !== "original" && (
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "baseline",
                  marginBottom: 4,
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
            )}

            {textDisplayMode !== "modern" && (
              <View
                style={{
                  marginLeft: textDisplayMode === "both" ? 32 : 0,
                }}
              >
                {/* Hidden text to measure full length - only needed for 'both' mode */}
                {textDisplayMode === "both" && (
                  <Text
                    variant="bodyMedium"
                    onTextLayout={(event) =>
                      handleTextLayout(verse.id || index, event)
                    }
                    style={{
                      textAlign: "left",
                      opacity: 0,
                      lineHeight: 21,
                      position: "absolute",
                      left: 0,
                      right: 0,
                      zIndex: -1,
                      fontFamily: isDyslexicFont
                        ? "OpenDyslexic-Italic"
                        : "Merriweather",
                    }}
                  >
                    {verse.original}
                  </Text>
                )}

                {textDisplayMode === "both" ? (
                  <TouchableOpacity
                    onPress={() => toggleExpanded(verse.id || index)}
                    disabled={
                      !multiLineVerses.has((verse.id || index).toString())
                    }
                    accessibilityRole="button"
                    accessibilityLabel={`Texte original: ${verse.original.substring(0, 50)}...`}
                    accessibilityHint={
                      expandedVerses.has((verse.id || index).toString())
                        ? "Appuyer pour réduire"
                        : "Appuyer pour afficher le texte complet"
                    }
                    accessibilityState={{
                      expanded: expandedVerses.has(
                        (verse.id || index).toString(),
                      ),
                    }}
                  >
                    <Text
                      variant="bodyMedium"
                      numberOfLines={
                        allOriginalExpanded ||
                        expandedVerses.has((verse.id || index).toString())
                          ? undefined
                          : originalNumberLines
                      }
                      style={{
                        textAlign: "left",
                        lineHeight: 24,
                        color: theme.colors.outline,
                        fontWeight: "200",
                        fontFamily: isDyslexicFont
                          ? "OpenDyslexic-Italic"
                          : "Merriweather",
                      }}
                    >
                      {verse.original}
                    </Text>
                  </TouchableOpacity>
                ) : (
                  // Original only mode - no indentation, always expanded
                  <Text
                    variant="bodyMedium"
                    style={{
                      textAlign: "left",
                      lineHeight: 24,
                      color: theme.colors.onSurfaceVariant,
                      fontWeight: "300",
                      fontFamily: isDyslexicFont
                        ? "OpenDyslexic-Italic"
                        : "Merriweather",
                    }}
                  >
                    {verse.original}
                  </Text>
                )}
              </View>
            )}
          </View>
        );
      },
      [
        expandedVerses,
        multiLineVerses,
        theme.colors.primary,
        theme.colors.primaryContainer,
        theme.colors.outline,
        theme.colors.onSurfaceVariant,
        highlightedVerseId,
        handleTextLayout,
        toggleExpanded,
        isDyslexicFont,
        allOriginalExpanded,
        textDisplayMode,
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
      <View
        style={{
          backgroundColor: theme.colors.background,
          marginHorizontal: -16,
          marginVertical: -8,
          paddingHorizontal: 16,
          paddingVertical: 16,
        }}
      >
        {verses.map((verse, index) => renderVerseItem(verse, index))}
      </View>
    );
  },
);

VerseList.displayName = "VerseList";

export default VerseList;
