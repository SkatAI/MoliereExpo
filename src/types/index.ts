export interface Play {
  play_key: string;
  title: string;
  slug: string;
  subtitle?: string;
  quote: string;
  presentation?: string;
  summary: string;
  detailed_summary?: string;
}

export interface Character {
  id?: number;
  play_key: string;
  name: string;
  avatar: string;
  bio: string;
  long_bio: string;
  featured: boolean;
  slug: string;
  principal: boolean;
}

export interface Scene {
  id?: number;
  play_key: string;
  act: number;
  scene: number;
  title: string;
  personnages: string;
  subtitle: string;
  summary: string;
  featured: boolean;
}

export interface Verse {
  id?: number;
  play_key: string;
  verse_id: number;
  act: number;
  scene: number;
  char: string;
  original: string;
  modern: string;
  char_slug: string;
}

// Computed structure interfaces (derived from verses)
export interface ActStructure {
  act_number: number;
  scenes: number[];
}

export type TextDisplayMode = "both" | "modern" | "original";
