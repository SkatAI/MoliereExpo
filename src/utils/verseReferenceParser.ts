export const fromRoman = (roman: string): number => {
  const romanValues: { [key: string]: number } = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };

  let result = 0;
  let prevValue = 0;

  for (let i = roman.length - 1; i >= 0; i--) {
    const currentValue = romanValues[roman[i]];
    if (!currentValue) {
      throw new Error(`Invalid Roman numeral character: ${roman[i]}`);
    }

    if (currentValue < prevValue) {
      result -= currentValue;
    } else {
      result += currentValue;
    }
    prevValue = currentValue;
  }

  return result;
};

export interface VerseReference {
  act: number;
  scene: number;
  verse: number;
  original: string;
}

// Regex pattern to match verse references like I.8.123, II.3.45, etc.
export const VERSE_REFERENCE_PATTERN = /\b([IVXLCDM]+)\.(\d+)\.(\d+)\b/g;

export const parseVerseReference = (
  reference: string,
): VerseReference | null => {
  // Reset regex lastIndex to ensure fresh match
  VERSE_REFERENCE_PATTERN.lastIndex = 0;

  const match = VERSE_REFERENCE_PATTERN.exec(reference);
  if (!match) {
    return null;
  }

  try {
    const [original, romanAct, sceneStr, verseStr] = match;
    const act = fromRoman(romanAct);
    const scene = parseInt(sceneStr, 10);
    const verse = parseInt(verseStr, 10);

    return {
      act,
      scene,
      verse,
      original,
    };
  } catch (error) {
    console.error("Error parsing verse reference:", error);
    return null;
  }
};

// Split text into segments, identifying verse references
export interface TextSegment {
  text: string;
  isVerseReference: boolean;
  reference?: VerseReference;
}

export const splitTextWithVerseReferences = (text: string): TextSegment[] => {
  const segments: TextSegment[] = [];
  let lastIndex = 0;

  // Create a new regex instance to avoid state issues
  const regex = new RegExp(VERSE_REFERENCE_PATTERN.source, "g");

  let match;
  while ((match = regex.exec(text)) !== null) {
    // Add text before the match
    if (match.index > lastIndex) {
      segments.push({
        text: text.substring(lastIndex, match.index),
        isVerseReference: false,
      });
    }

    // Parse and add the verse reference
    const reference = parseVerseReference(match[0]);
    if (reference) {
      segments.push({
        text: match[0],
        isVerseReference: true,
        reference,
      });
    } else {
      // If parsing failed, treat as regular text
      segments.push({
        text: match[0],
        isVerseReference: false,
      });
    }

    lastIndex = regex.lastIndex;
  }

  // Add remaining text after the last match
  if (lastIndex < text.length) {
    segments.push({
      text: text.substring(lastIndex),
      isVerseReference: false,
    });
  }

  return segments;
};
