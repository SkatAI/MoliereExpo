export interface Play {
  id: string;
  title: string;
  coverImage: string;
  quote: string;
  summary: string;
  analysis: string;
  characters: Character[];
  acts: Act[];
}

export interface Character {
  name: string;
  avatar: string;
  bio: string;
  long_bio: string;
  featured: boolean;
}

export interface Act {
  actNumber: number;
  scenes: Scene[];
}

export interface Scene {
  actNumber: number;
  sceneNumber: number;
  summary?: string;
  characters: string[];
  verses: Verse[];
}

export interface Verse {
  verse_id: number;
  char: string;
  text: string;
  modern: string;
}

export type ReadingMode = 'default' | 'modern' | 'original';

export interface ReadingSettings {
  mode: ReadingMode;
  fontSize: number;
  fontFamily: string;
  lineSpacing: number;
  letterSpacing: number;
  backgroundColor: string;
  darkMode: boolean;
}