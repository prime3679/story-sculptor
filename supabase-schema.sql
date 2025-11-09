-- Story Sculptor Database Schema
-- Run this in your Supabase SQL Editor to create the database structure

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  genre TEXT,
  premise TEXT,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'in-progress', 'complete')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Scenes table
CREATE TABLE IF NOT EXISTS scenes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
  position INTEGER NOT NULL,
  content TEXT,
  version_number INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(project_id, position)
);

-- Scene branches (for Dreaming mode)
CREATE TABLE IF NOT EXISTS scene_branches (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  scene_id UUID REFERENCES scenes(id) ON DELETE CASCADE NOT NULL,
  content TEXT NOT NULL,
  branch_type TEXT NOT NULL,
  selected BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Editorial notes (for Teaching mode)
CREATE TABLE IF NOT EXISTS editorial_notes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  scene_id UUID REFERENCES scenes(id) ON DELETE CASCADE NOT NULL,
  note_type TEXT NOT NULL CHECK (note_type IN ('show-dont-tell', 'character', 'pacing', 'dialogue', 'emotional-truth', 'structure')),
  content TEXT NOT NULL,
  principle TEXT NOT NULL,
  example TEXT NOT NULL,
  suggestion TEXT NOT NULL,
  accepted BOOLEAN,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Story DNA (for Weaving mode)
CREATE TABLE IF NOT EXISTS story_dna (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE NOT NULL UNIQUE,
  characters JSONB DEFAULT '[]'::JSONB,
  themes JSONB DEFAULT '[]'::JSONB,
  plot_threads JSONB DEFAULT '[]'::JSONB,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_scenes_project_id ON scenes(project_id);
CREATE INDEX IF NOT EXISTS idx_scenes_position ON scenes(project_id, position);
CREATE INDEX IF NOT EXISTS idx_scene_branches_scene_id ON scene_branches(scene_id);
CREATE INDEX IF NOT EXISTS idx_editorial_notes_scene_id ON editorial_notes(scene_id);
CREATE INDEX IF NOT EXISTS idx_story_dna_project_id ON story_dna(project_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers to auto-update updated_at
CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_story_dna_updated_at
  BEFORE UPDATE ON story_dna
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Function to initialize Story DNA when a project is created
CREATE OR REPLACE FUNCTION initialize_story_dna()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO story_dna (project_id, characters, themes, plot_threads)
  VALUES (NEW.id, '[]'::JSONB, '[]'::JSONB, '[]'::JSONB);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-create Story DNA for new projects
CREATE TRIGGER create_story_dna_on_project_creation
  AFTER INSERT ON projects
  FOR EACH ROW
  EXECUTE FUNCTION initialize_story_dna();

-- Enable Row Level Security (optional but recommended)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE scenes ENABLE ROW LEVEL SECURITY;
ALTER TABLE scene_branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE editorial_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE story_dna ENABLE ROW LEVEL SECURITY;

-- Create policies (allow all for now - adjust based on auth requirements)
CREATE POLICY "Allow all on projects" ON projects FOR ALL USING (true);
CREATE POLICY "Allow all on scenes" ON scenes FOR ALL USING (true);
CREATE POLICY "Allow all on scene_branches" ON scene_branches FOR ALL USING (true);
CREATE POLICY "Allow all on editorial_notes" ON editorial_notes FOR ALL USING (true);
CREATE POLICY "Allow all on story_dna" ON story_dna FOR ALL USING (true);
