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
  verse?: number;
  original: string;
}

// Regex pattern to match verse references like I.8.123, II.3.45, etc.
export const VERSE_REFERENCE_PATTERN = /\b([IVXLCDM]+)\.(\d+)\.(\d+)\b/g;

// Regex pattern to match act.scene references like I.8, II.3, etc.
export const ACT_SCENE_REFERENCE_PATTERN = /\b([IVXLCDM]+)\.(\d+)\b/g;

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

  // First, find all verse references (act.scene.verse)
  const verseMatches: { match: RegExpExecArray; index: number }[] = [];
  const verseRegex = new RegExp(VERSE_REFERENCE_PATTERN.source, "g");
  let verseMatch: RegExpExecArray | null;
  while ((verseMatch = verseRegex.exec(text)) !== null) {
    verseMatches.push({ match: verseMatch, index: verseMatch.index });
  }

  // Then, find all act.scene references
  const actSceneMatches: { match: RegExpExecArray; index: number }[] = [];
  const actSceneRegex = new RegExp(ACT_SCENE_REFERENCE_PATTERN.source, "g");
  let actSceneMatch: RegExpExecArray | null;
  while ((actSceneMatch = actSceneRegex.exec(text)) !== null) {
    // Check if this is not part of a verse reference
    const isPartOfVerseRef = verseMatches.some(
      (vm) =>
        vm.index <= actSceneMatch!.index &&
        vm.index + vm.match[0].length > actSceneMatch!.index,
    );
    if (!isPartOfVerseRef) {
      actSceneMatches.push({
        match: actSceneMatch,
        index: actSceneMatch.index,
      });
    }
  }

  // Combine and sort all matches
  const allMatches = [...verseMatches, ...actSceneMatches].sort(
    (a, b) => a.index - b.index,
  );

  let lastIndex = 0;
  for (const { match, index } of allMatches) {
    // Add text before the match
    if (index > lastIndex) {
      segments.push({
        text: text.substring(lastIndex, index),
        isVerseReference: false,
      });
    }

    // Parse the reference
    const isVerseRef = match[0].split(".").length === 3;
    if (isVerseRef) {
      try {
        const [, romanAct, sceneStr, verseStr] = match;
        const act = fromRoman(romanAct);
        const scene = parseInt(sceneStr, 10);
        const verse = parseInt(verseStr, 10);
        segments.push({
          text: match[0],
          isVerseReference: true,
          reference: { act, scene, verse, original: match[0] },
        });
      } catch {
        segments.push({ text: match[0], isVerseReference: false });
      }
    } else {
      // Act.Scene reference
      try {
        const [, romanAct, sceneStr] = match;
        const act = fromRoman(romanAct);
        const scene = parseInt(sceneStr, 10);
        segments.push({
          text: match[0],
          isVerseReference: true,
          reference: { act, scene, original: match[0] },
        });
      } catch {
        segments.push({ text: match[0], isVerseReference: false });
      }
    }

    lastIndex = index + match[0].length;
  }

  // Add remaining text
  if (lastIndex < text.length) {
    segments.push({
      text: text.substring(lastIndex),
      isVerseReference: false,
    });
  }

  return segments;
};
