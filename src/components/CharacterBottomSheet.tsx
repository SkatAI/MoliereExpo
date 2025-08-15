import React, { forwardRef, useCallback } from "react";
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { useTheme } from "react-native-paper";
import { Character, Play } from "../types";
import CharacterCard from "./CharacterCard";

interface CharacterBottomSheetProps {
  snapPoints: string[];
  selectedCharacter: Character | null;
  play?: Play;
  onClose: () => void;
  onChange: (index: number) => void;
}

const CharacterBottomSheet = forwardRef<BottomSheet, CharacterBottomSheetProps>(
  ({ snapPoints, selectedCharacter, play, onClose, onChange }, ref) => {
    const theme = useTheme();

    const handleClosePress = useCallback(() => {
      onClose();
    }, [onClose]);

    return (
      <BottomSheet
        ref={ref}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose={true}
        onChange={onChange}
        backgroundStyle={{
          backgroundColor: theme.colors.primaryContainer,
          borderWidth: 1,
          borderColor: theme.colors.outline,
        }}
        handleIndicatorStyle={{
          backgroundColor: theme.colors.onSurfaceVariant,
          // marginTop: 8,
        }}
        accessibilityViewIsModal={true}
        accessibilityLabel="Fiche du personnage"
      >
        <BottomSheetScrollView
          style={{
            flex: 1,
          }}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingTop: 0,
            paddingBottom: 16,
            // marginTop: -16,
          }}
          showsVerticalScrollIndicator={true}
        >
          {selectedCharacter && (
            <CharacterCard
              character={selectedCharacter}
              play={play}
              onClose={handleClosePress}
            />
          )}
        </BottomSheetScrollView>
      </BottomSheet>
    );
  },
);

CharacterBottomSheet.displayName = "CharacterBottomSheet";

export default CharacterBottomSheet;
