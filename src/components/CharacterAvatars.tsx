import React from "react";
import { ScrollView, View, Image } from "react-native";
import { useTheme, Text } from "react-native-paper";
import { Verse } from "../types";

interface CharacterAvatarsProps {
  playKey: string;
  verses: Verse[];
}

const getCharacterImageSource = (playKey: string, charSlug: string) => {
  const imageMap: Record<string, Record<string, any>> = {
    AVR: {
      avr_char_anselme: require("../../assets/characters/AVR/avr_char_anselme_small.webp"),
      avr_char_brindavoine: require("../../assets/characters/AVR/avr_char_brindavoine_small.webp"),
      avr_char_cleante: require("../../assets/characters/AVR/avr_char_cleante_small.webp"),
      "avr_char_dame-claude": require("../../assets/characters/AVR/avr_char_dame-claude_small.webp"),
      avr_char_elise: require("../../assets/characters/AVR/avr_char_elise_small.webp"),
      avr_char_frosine: require("../../assets/characters/AVR/avr_char_frosine_small.webp"),
      avr_char_harpagon: require("../../assets/characters/AVR/avr_char_harpagon_small.webp"),
      "avr_char_la-fleche": require("../../assets/characters/AVR/avr_char_la-fleche_small.webp"),
      "avr_char_la-merluche": require("../../assets/characters/AVR/avr_char_la-merluche_small.webp"),
      "avr_char_le-commissaire": require("../../assets/characters/AVR/avr_char_le-commissaire_small.webp"),
      "avr_char_maitre-jacques": require("../../assets/characters/AVR/avr_char_maitre-jacques_small.webp"),
      "avr_char_maitre-simon": require("../../assets/characters/AVR/avr_char_maitre-simon_small.webp"),
      avr_char_mariane: require("../../assets/characters/AVR/avr_char_mariane_small.webp"),
      avr_char_valere: require("../../assets/characters/AVR/avr_char_valere_small.webp"),
    },
    DJP: {
      djp_char_charlotte: require("../../assets/characters/DJP/djp_char_charlotte_small.webp"),
      djp_char_commandeur: require("../../assets/characters/DJP/djp_char_commandeur_small.webp"),
      "djp_char_dom-juan": require("../../assets/characters/DJP/djp_char_dom-juan_small.webp"),
      "djp_char_don-alonse": require("../../assets/characters/DJP/djp_char_don-alonse_small.webp"),
      "djp_char_don-carlos": require("../../assets/characters/DJP/djp_char_don-carlos_small.webp"),
      "djp_char_don-juan": require("../../assets/characters/DJP/djp_char_don-juan_small.webp"),
      "djp_char_don-louis": require("../../assets/characters/DJP/djp_char_don-louis_small.webp"),
      "djp_char_done-elvire2": require("../../assets/characters/DJP/djp_char_done-elvire2_small.webp"),
      "djp_char_done-elvire": require("../../assets/characters/DJP/djp_char_done-elvire_small.webp"),
      djp_char_gusman: require("../../assets/characters/DJP/djp_char_gusman_small.webp"),
      djp_char_laramee: require("../../assets/characters/DJP/djp_char_laramee_small.webp"),
      djp_char_laviolette: require("../../assets/characters/DJP/djp_char_laviolette_small.webp"),
      "djp_char_le-spectre": require("../../assets/characters/DJP/djp_char_le-spectre_small.webp"),
      djp_char_mathurine: require("../../assets/characters/DJP/djp_char_mathurine_small.webp"),
      djp_char_mdimanche: require("../../assets/characters/DJP/djp_char_mdimanche_small.webp"),
      djp_char_pelerin: require("../../assets/characters/DJP/djp_char_pelerin_small.webp"),
      djp_char_pierrot: require("../../assets/characters/DJP/djp_char_pierrot_small.webp"),
      djp_char_ragotin: require("../../assets/characters/DJP/djp_char_ragotin_small.webp"),
      djp_char_sganarelle: require("../../assets/characters/DJP/djp_char_sganarelle_small.webp"),
    },
    FSC: {
      fsc_char_argante: require("../../assets/characters/FSC/fsc_char_argante_small.webp"),
      fsc_char_carle: require("../../assets/characters/FSC/fsc_char_carle_small.webp"),
      fsc_char_geronte: require("../../assets/characters/FSC/fsc_char_geronte_small.webp"),
      fsc_char_hyacinte: require("../../assets/characters/FSC/fsc_char_hyacinte_small.webp"),
      fsc_char_leandre: require("../../assets/characters/FSC/fsc_char_leandre_small.webp"),
      fsc_char_nerine: require("../../assets/characters/FSC/fsc_char_nerine_small.webp"),
      fsc_char_octave: require("../../assets/characters/FSC/fsc_char_octave_small.webp"),
      fsc_char_scapin: require("../../assets/characters/FSC/fsc_char_scapin_small.webp"),
      fsc_char_sylvestre: require("../../assets/characters/FSC/fsc_char_sylvestre_small.webp"),
      fsc_char_zerbinette: require("../../assets/characters/FSC/fsc_char_zerbinette_small.webp"),
    },
    LMI: {
      lmi_char_angelique: require("../../assets/characters/LMI/lmi_char_angelique_small.webp"),
      lmi_char_argan: require("../../assets/characters/LMI/lmi_char_argan_small.webp"),
      lmi_char_beline: require("../../assets/characters/LMI/lmi_char_beline_small.webp"),
      lmi_char_beralde: require("../../assets/characters/LMI/lmi_char_beralde_small.webp"),
      lmi_char_cleante: require("../../assets/characters/LMI/lmi_char_cleante_small.webp"),
      lmi_char_louison: require("../../assets/characters/LMI/lmi_char_louison_small.webp"),
      "lmi_char_monsieur-de-bonnefoy": require("../../assets/characters/LMI/lmi_char_monsieur-de-bonnefoy_small.webp"),
      "lmi_char_monsieur-diafoirus": require("../../assets/characters/LMI/lmi_char_monsieur-diafoirus_small.webp"),
      "lmi_char_monsieur-fleurant": require("../../assets/characters/LMI/lmi_char_monsieur-fleurant_small.webp"),
      "lmi_char_monsieur-purgon": require("../../assets/characters/LMI/lmi_char_monsieur-purgon_small.webp"),
      "lmi_char_thomas-diafoirus": require("../../assets/characters/LMI/lmi_char_thomas-diafoirus_small.webp"),
      lmi_char_toinette: require("../../assets/characters/LMI/lmi_char_toinette_small.webp"),
    },
    MML: {
      mml_char_geronte: require("../../assets/characters/MML/mml_char_geronte_small.webp"),
      "mml_char_headshot-default": require("../../assets/characters/MML/mml_char_headshot-default_small.webp"),
      mml_char_jacqueline: require("../../assets/characters/MML/mml_char_jacqueline_small.webp"),
      mml_char_leandre: require("../../assets/characters/MML/mml_char_leandre_small.webp"),
      mml_char_lucas: require("../../assets/characters/MML/mml_char_lucas_small.webp"),
      mml_char_lucinde: require("../../assets/characters/MML/mml_char_lucinde_small.webp"),
      "mml_char_m-robert": require("../../assets/characters/MML/mml_char_m-robert_small.webp"),
      mml_char_martine: require("../../assets/characters/MML/mml_char_martine_small.webp"),
      mml_char_moliere: require("../../assets/characters/MML/mml_char_moliere_small.webp"),
      mml_char_other: require("../../assets/characters/MML/mml_char_other_small.webp"),
      mml_char_perrin: require("../../assets/characters/MML/mml_char_perrin_small.webp"),
      mml_char_sganarelle: require("../../assets/characters/MML/mml_char_sganarelle_small.webp"),
      mml_char_thibaut: require("../../assets/characters/MML/mml_char_thibaut_small.webp"),
      mml_char_valere: require("../../assets/characters/MML/mml_char_valere_small.webp"),
    },
  };

  return imageMap[playKey]?.[charSlug] || null;
};

const CharacterAvatars: React.FC<CharacterAvatarsProps> = ({
  playKey,
  verses,
}) => {
  const theme = useTheme();

  const getUniqueCharacterSlugs = () => {
    return Array.from(
      new Set(verses.map((verse) => verse.char_slug).filter(Boolean)),
    );
  };

  const uniqueCharacterSlugs = getUniqueCharacterSlugs();

  if (uniqueCharacterSlugs.length === 0) {
    return null;
  }

  return (
    <View style={{ marginVertical: 16 }}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {uniqueCharacterSlugs.map((charSlug) => {
          const imageSource = getCharacterImageSource(playKey, charSlug);
          if (!imageSource) return null;

          return (
            <View
              key={charSlug}
              style={{ marginHorizontal: 4, alignItems: "center" }}
            >
              <Image
                source={imageSource}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  backgroundColor: theme.colors.surfaceVariant,
                }}
                resizeMode="cover"
              />
              <Text
                variant="bodySmall"
                style={{
                  marginTop: 4,
                  maxWidth: 50,
                  textTransform: "capitalize",
                }}
                numberOfLines={1}
              >
                {charSlug.split("_").pop()?.replace(/-/g, " ")}
              </Text>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default CharacterAvatars;
