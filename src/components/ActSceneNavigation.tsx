import React from "react";
import { ScrollView, View, TouchableOpacity } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { Scene } from "../types";
import { toRoman } from "../utils/romanNumerals";

interface ActSceneNavigationProps {
  scenes: Scene[];
  selectedAct: number | null;
  selectedScene: number;
  onActChange: (act: number) => void;
  onSceneChange: (sceneIndex: number) => void;
}

const ActSceneNavigation: React.FC<ActSceneNavigationProps> = ({
  scenes,
  selectedAct,
  selectedScene,
  onActChange,
  onSceneChange,
}) => {
  const theme = useTheme();

  const getActNumbers = () => {
    return Array.from(new Set(scenes.map((scene) => scene.act))).sort(
      (a, b) => a - b,
    );
  };

  const currentActScenes = selectedAct
    ? scenes.filter((scene) => scene.act === selectedAct)
    : [];

  return (
    <>
      {/* Acts Header */}
      <View
        style={{
          borderBottomWidth: 0,
          backgroundColor: theme.colors.surface,
        }}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ padding: 8 }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text
              variant="titleMedium"
              style={{ marginBottom: 4, marginRight: 0 }}
            >
              Acte :
            </Text>

            {getActNumbers().map((actNumber) => (
              <TouchableOpacity
                key={actNumber}
                onPress={() => onActChange(actNumber)}
                style={{ marginHorizontal: 4 }}
              >
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: selectedAct === actNumber ? "bold" : "normal",
                    color:
                      selectedAct === actNumber
                        ? theme.colors.primary
                        : theme.colors.onSurfaceVariant,
                    borderBottomWidth: selectedAct === actNumber ? 2 : 0,
                    borderBottomColor: theme.colors.primary,
                    paddingBottom: 2,
                  }}
                >
                  {toRoman(actNumber)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Scenes Header */}
      {selectedAct && currentActScenes.length > 0 && (
        <View
          style={{
            borderBottomWidth: 1,
            borderBottomColor: theme.colors.outline,
            backgroundColor: theme.colors.surfaceVariant,
          }}
        >
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ padding: 8 }}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text
                variant="titleMedium"
                style={{ marginBottom: 4, marginRight: 0 }}
              >
                Scène :
              </Text>
              {currentActScenes.map((scene, index) => (
                <TouchableOpacity
                  key={scene.scene}
                  onPress={() => onSceneChange(index)}
                  style={{ marginHorizontal: 4 }}
                >
                  <Text
                    style={{
                      fontSize: 18,
                      fontWeight: selectedScene === index ? "bold" : "normal",
                      color:
                        selectedScene === index
                          ? theme.colors.primary
                          : theme.colors.onSurfaceVariant,
                      borderBottomWidth: selectedScene === index ? 2 : 0,
                      borderBottomColor: theme.colors.primary,
                      paddingBottom: 2,
                    }}
                  >
                    {scene.scene}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>
      )}
    </>
  );
};

export default ActSceneNavigation;
