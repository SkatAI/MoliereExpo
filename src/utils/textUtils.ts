/**
 * Process text to preserve line breaks and clean content
 */
export function processPlayText(text: string): string {
  if (!text) return "";

  return (
    text
      // Normalize different line break formats
      .replace(/\r\n/g, "\n") // Windows line breaks
      .replace(/\r/g, "\n") // Mac line breaks
      // Clean up extra whitespace but preserve single line breaks
      .replace(/[ \t]+/g, " ") // Multiple spaces/tabs to single space
      .replace(/ *\n */g, "\n") // Remove spaces around line breaks
      .replace(/\n{3,}/g, "\n\n") // Multiple line breaks to double
      .trim()
  );
}
