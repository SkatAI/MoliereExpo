import React, { forwardRef, useCallback } from "react";
import { TouchableOpacity } from "react-native";
import BottomSheet, { BottomSheetView, BottomSheetScrollView } from "@gorhom/bottom-sheet";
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
    const handleClosePress = useCallback(() => {
      onClose();
    }, [onClose]);

    return (
      <BottomSheet
        ref={ref}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose={true}
        backgroundStyle={{ backgroundColor: "#F2F2F2" }}
        onChange={onChange}
      >
        <TouchableOpacity
          onPress={handleClosePress}
          activeOpacity={1}
          style={{ flex: 1 }}
        >
          <BottomSheetView
            style={{
              flex: 1,
              paddingHorizontal: 16,
              paddingTop: -8,
            }}
          >
            <BottomSheetScrollView
              style={{ flex: 1 }}
              showsVerticalScrollIndicator={true}
              contentContainerStyle={{
                flexGrow: 1,
                paddingBottom: 16,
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
        </TouchableOpacity>
      </BottomSheet>
    );
  },
);

CharacterBottomSheet.displayName = "CharacterBottomSheet";

export default CharacterBottomSheet;