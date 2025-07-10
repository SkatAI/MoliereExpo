export interface Play {
  play_id: string;
  title: string;
  coverImage: string;
  quote: string;
}

export interface PlayContent {
  content_id: string;
  play_id: string;
  content_type: 'summary' | 'analysis';
  title: string;
  content: string;        // Markdown/HTML with markup
  content_plain: string;  // Plain text for search
  created_at: string;
  updated_at: string;
}

export interface Character {
  char_id: string;
  play_id: string;
  name: string;
  bio: string;
  long_bio: string;
  avatar: string;
  featured: boolean;
}

export interface SceneInfo {
  play_id: string;
  act_number: number;
  scene_number: number;
  verse_count: number;
  summary: string;
  characters: string[]; // char_ids appearing in this scene
}


export interface Verse {
  verse_id: string;
  play_id: string;
  act_number: number;
  scene_number: number;
  char_id: string;
  original_text: string;
  modern_text: string;
  verse_order: number;
}

// Computed structure interfaces (derived from verses)
export interface ActStructure {
  act_number: number;
  scenes: number[];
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