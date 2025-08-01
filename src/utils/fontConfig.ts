interface FontFamily {
  regular: string;
  italic: string;
  bold: string;
  boldItalic: string;
}

interface FontConfig {
  standard: FontFamily;
  dyslexic: FontFamily;
}

export const fontConfig: FontConfig = {
  standard: {
    regular: "Inter",
    italic: "Merriweather-Italic",
    bold: "Inter",
    boldItalic: "Merriweather-Italic",
  },
  dyslexic: {
    regular: "OpenDyslexic-Regular",
    italic: "OpenDyslexic-Italic",
    bold: "OpenDyslexic-Bold",
    boldItalic: "OpenDyslexic-Bold-Italic",
  },
};

export function getFontFamily(
  isDyslexic: boolean,
  variant: keyof FontFamily = "regular",
): string {
  return isDyslexic
    ? fontConfig.dyslexic[variant]
    : fontConfig.standard[variant];
}
