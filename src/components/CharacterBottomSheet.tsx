import React, { forwardRef, useCallback } from "react";
import BottomSheet, {
  BottomSheetView,
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";
import { useTheme } from "react-native-paper";
import { Character } from "../types";
import CharacterCard from "./CharacterCard";

interface CharacterBottomSheetProps {
  snapPoints: string[];
  selectedCharacter: Character | null;
  onClose: () => void;
  onChange: (index: number) => void;
}

const CharacterBottomSheet = forwardRef<BottomSheet, CharacterBottomSheetProps>(
  ({ snapPoints, selectedCharacter, onClose, onChange }, ref) => {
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
        backgroundStyle={{ backgroundColor: theme.colors.surface }}
        handleIndicatorStyle={{
          backgroundColor: theme.colors.onSurfaceVariant,
        }}
      >
        <BottomSheetView
          style={{
            flex: 1,
            paddingHorizontal: theme.spacing?.medium || 16,
            paddingTop: -8,
            backgroundColor: theme.colors.surface,
          }}
        >
          <BottomSheetScrollView
            style={{
              flex: 1,
              backgroundColor: theme.colors.surface,
            }}
            showsVerticalScrollIndicator={true}
            contentContainerStyle={{
              flexGrow: 1,
              paddingBottom: theme.spacing?.medium || 16,
            }}
          >
            {selectedCharacter && (
              <CharacterCard
                character={selectedCharacter}
                onClose={handleClosePress}
              />
            )}
          </BottomSheetScrollView>
        </BottomSheetView>
      </BottomSheet>
    );
  },
);

CharacterBottomSheet.displayName = "CharacterBottomSheet";

export default CharacterBottomSheet;
