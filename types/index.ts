// Database types
export interface Project {
  id: string;
  title: string;
  genre: string | null;
  premise: string | null;
  status: 'draft' | 'in-progress' | 'complete';
  created_at: string;
  updated_at: string;
}

export interface Scene {
  id: string;
  project_id: string;
  position: number;
  content: string | null;
  version_number: number;
  created_at: string;
}

export interface SceneBranch {
  id: string;
  scene_id: string;
  content: string;
  branch_type: string;
  selected: boolean;
  created_at: string;
}

export interface EditorialNote {
  id: string;
  scene_id: string;
  note_type: NoteType;
  content: string;
  principle: string;
  example: string;
  suggestion: string;
  accepted: boolean | null;
  created_at: string;
}

export type NoteType =
  | 'show-dont-tell'
  | 'character'
  | 'pacing'
  | 'dialogue'
  | 'emotional-truth'
  | 'structure';

export interface Character {
  name: string;
  traits: string[];
  arc_status: string;
}

export interface PlotThread {
  thread: string;
  status: 'active' | 'resolved' | 'introduced';
  scenes: number[];
}

export interface StoryDNA {
  id: string;
  project_id: string;
  characters: Character[];
  themes: string[];
  plot_threads: PlotThread[];
  updated_at: string;
}

// AI Response types
export interface TeachingResponse {
  note_type: NoteType;
  feedback: string;
  principle: string;
  example: string;
  suggestion: string;
}

export interface DreamingOption {
  label: string;
  opening: string;
}

export interface DreamingResponse {
  options: DreamingOption[];
}

export interface WeavingResponse {
  characters: Character[];
  themes: string[];
  plot_threads: PlotThread[];
  consistency_notes: string[];
}

// Setup configuration
export interface SetupConfig {
  anthropicKey: string;
  supabaseUrl: string;
  supabaseKey: string;
}

// UI State types
export type AIMode = 'idle' | 'teaching' | 'dreaming' | 'weaving';

export interface EditorState {
  content: string;
  wordCount: number;
  isModified: boolean;
}
