/**
 * Centralized alt text descriptions for all images in the app
 * Edit all descriptions in one place for easy maintenance
 */

// Character image alt text descriptions
export const CHARACTER_ALT_TEXT: Record<string, string> = {
  // L'Avare (AVR)
  avr_char_anselme: "L'avare - Anselme",
  avr_char_brindavoine: "L'avare - Brindavoine",
  avr_char_cleante: "L'avare - Cleante",
  "avr_char_dame-claude": "L'avare - Dame Claude",
  avr_char_elise: "L'avare - Elise",
  avr_char_frosine: "L'avare - Frosine",
  avr_char_harpagon: "L'avare - Harpagon",
  "avr_char_la-fleche": "L'avare - La fleche",
  "avr_char_la-merluche": "L'avare - La merluche",
  "avr_char_le-commissaire": "L'avare - Le commissaire",
  "avr_char_maitre-jacques": "L'avare - Maitre Jacques",
  "avr_char_maitre-simon": "L'avare - Maitre Simon",
  avr_char_mariane: "L'avare - Mariane",
  avr_char_valere: "L'avare - Valere",

  // Dom Juan ou le Festin de pierre (DJP)
  djp_char_charlotte: "Dom Juan - Charlotte",
  "djp_char_la-statue-du-commandeur": "Dom Juan - La statue du commandeur",
  "djp_char_dom-juan": "Dom Juan - Dom Juan",
  "djp_char_don-alonse": "Dom Juan - Don Alonse",
  "djp_char_don-carlos": "Dom Juan - Don Carlos",
  "djp_char_don-juan": "Dom Juan - Don Juan",
  "djp_char_don-louis": "Dom Juan - Don Louis",
  "djp_char_done-elvire2": "Dom Juan - Don Elvire",
  "djp_char_done-elvire": "Dom Juan - Don Elvire",
  djp_char_gusman: "Dom Juan - Gusman",
  "djp_char_la-ramee": "Dom Juan - La ramee",
  "djp_char_la-violette": "Dom Juan - La violette",
  "djp_char_le-spectre": "Dom Juan - Le spectre",
  djp_char_mathurine: "Dom Juan - Mathurine",
  "djp_char_m-dimanche": "Dom Juan - M Dimanche",
  djp_char_pelerin: "Dom Juan - Pelerin",
  djp_char_pierrot: "Dom Juan - Pierrot",
  djp_char_ragotin: "Dom Juan - Ragotin",
  djp_char_sganarelle: "Dom Juan - Sganarelle",

  // Les Fourberies de Scapin (FSC)
  fsc_char_argante: "Les Fourberies de Scapin - Argante",
  fsc_char_carle: "Les Fourberies de Scapin - Carle",
  fsc_char_hyacinte: "Les Fourberies de Scapin - Hyacinte",
  fsc_char_leandre: "Les Fourberies de Scapin - Leandre",
  fsc_char_nerine: "Les Fourberies de Scapin - Nerine",
  fsc_char_octave: "Les Fourberies de Scapin - Octave",
  fsc_char_scapin: "Les Fourberies de Scapin - Scapin",
  fsc_char_sylvestre: "Les Fourberies de Scapin - Sylvestre",
  fsc_char_zerbinette: "",

  // Le Malade imaginaire (LMI)
  lmi_char_angelique: "Le Malade imaginaire - Angelique",
  lmi_char_argan: "Le Malade imaginaire - Argan",
  lmi_char_beline: "Le Malade imaginaire - Beline",
  lmi_char_beralde: "Le Malade imaginaire - Beralde",
  lmi_char_cleante: "Le Malade imaginaire - Cleante",
  lmi_char_louison: "Le Malade imaginaire - Louison",
  "lmi_char_monsieur-de-bonnefoy":
    "Le Malade imaginaire - Monsieur de Bonnefoy",
  "lmi_char_monsieur-diafoirus": "Le Malade imaginaire - Monsieur Diafoirus",
  "lmi_char_monsieur-fleurant": "Le Malade imaginaire - Monsieur Fleurant",
  "lmi_char_monsieur-purgon": "Le Malade imaginaire - Monsieur Purgon",
  "lmi_char_thomas-diafoirus": "Le Malade imaginaire - Thomas Diafoirus",
  lmi_char_toinette: "Le Malade imaginaire - Toinette",

  // Le Médecin malgré lui (MML)
  mml_char_geronte: "Le Médecin malgré lui - Geronte",
  "mml_char_headshot-default": "Le Médecin malgré lui - Headshot Default",
  mml_char_jacqueline: "Le Médecin malgré lui - Jacqueline",
  mml_char_leandre: "Le Médecin malgré lui - Leandre",
  mml_char_lucas: "Le Médecin malgré lui - Lucas",
  mml_char_lucinde: "Le Médecin malgré lui - Lucinde",
  "mml_char_m-robert": "Le Médecin malgré lui - M Robert",
  mml_char_martine: "Le Médecin malgré lui - Martine",
  mml_char_moliere: "Le Médecin malgré lui - Moliere",
  mml_char_other: "Le Médecin malgré lui - Other",
  mml_char_perrin: "Le Médecin malgré lui - Perrin",
  mml_char_sganarelle: "Le Médecin malgré lui - Sganarelle",
  mml_char_thibaut: "Le Médecin malgré lui - Thibaut",
  mml_char_valere: "Le Médecin malgré lui - Valere",
};

// Play cover image alt text descriptions
export const PLAY_ALT_TEXT: Record<string, string> = {
  avr_play_large: "L'avare - Couverture",
  djp_play_large: "Dom Juan - Couverture",
  fsc_play_large: "Les Fourberies de Scapin - Couverture",
  lmi_play_large: "Le Malade imaginaire - Couverture",
  mml_play_large: "Le Médecin malgré lui - Couverture",
};

// Character relationship graph alt text descriptions
export const GRAPH_ALT_TEXT: Record<string, string> = {
  avr_graph_large: "L'avare - Les liens entre les personnages",
  djp_graph_large: "Dom Juan - Les liens entre les personnages",
  fsc_graph_large: "Les Fourberies de Scapin - Les liens entre les personnages",
  lmi_graph_large: "Le Malade imaginaire - Les liens entre les personnages",
  mml_graph_large: "Le Médecin malgré lui - Les liens entre les personnages",
};

/**
 * Get alt text for character image
 */
export function getCharacterAltText(charSlug: string): string {
  return CHARACTER_ALT_TEXT[charSlug] || "";
}

/**
 * Get alt text for play cover image
 */
export function getPlayAltText(playKey: string): string {
  return PLAY_ALT_TEXT[`${playKey}_play_large`] || "";
}

/**
 * Get alt text for character relationship graph
 */
export function getGraphAltText(playKey: string): string {
  return GRAPH_ALT_TEXT[`${playKey}_graph_large`] || "";
}
