'use client';

import { useEffect, useState, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Editor } from '@/components/write/Editor';
import { AIPartner } from '@/components/write/AIPartner';
import { StoryDNA } from '@/components/write/StoryDNA';
import { getSupabase } from '@/lib/supabase';
import type { Project, Scene, StoryDNA as StoryDNAType, TeachingResponse, DreamingOption } from '@/types';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useKeyboard } from '@/hooks/useKeyboard';

export default function WritePage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.projectId as string;

  const [project, setProject] = useState<Project | null>(null);
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [storyDna, setStoryDna] = useState<StoryDNAType | null>(null);

  const [aiMode, setAiMode] = useState<'idle' | 'teaching' | 'dreaming' | 'streaming'>('idle');
  const [teachingNote, setTeachingNote] = useState<TeachingResponse | null>(null);
  const [dreamingOptions, setDreamingOptions] = useState<DreamingOption[] | null>(null);
  const [streamingText, setStreamingText] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProject = useCallback(async () => {
    try {
      const supabase = getSupabase();

      // Load project
      const { data: projectData, error: projectError } = await (supabase
        .from('projects') as any)
        .select('*')
        .eq('id', projectId)
        .single();

      if (projectError) throw projectError;
      setProject(projectData);

      // Load scenes
      const { data: scenesData, error: scenesError } = await (supabase
        .from('scenes') as any)
        .select('*')
        .eq('project_id', projectId)
        .order('position', { ascending: true });

      if (scenesError) throw scenesError;
      setScenes(scenesData || []);

      // Load story DNA
      const { data: dnaData, error: dnaError } = await (supabase
        .from('story_dna') as any)
        .select('*')
        .eq('project_id', projectId)
        .single();

      if (dnaError && dnaError.code !== 'PGRST116') throw dnaError;
      setStoryDna(dnaData);

      setLoading(false);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  }, [projectId]);

  const handleContentChange = async (content: string) => {
    if (!scenes[currentSceneIndex]) return;

    const supabase = getSupabase();
    await (supabase
      .from('scenes') as any)
      .update({ content })
      .eq('id', scenes[currentSceneIndex].id);

    // Update local state
    const newScenes = [...scenes];
    newScenes[currentSceneIndex] = { ...newScenes[currentSceneIndex], content };
    setScenes(newScenes);
  };

  const handleGetFeedback = async () => {
    const currentScene = scenes[currentSceneIndex];
    if (!currentScene?.content) return;

    setAiMode('streaming');
    setStreamingText('');

    try {
      const response = await fetch('/api/ai/teach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sceneContent: currentScene.content,
          storyDna: storyDna,
        }),
      });

      const data = await response.json();
      setTeachingNote(data);
      setAiMode('teaching');
    } catch (err) {
      console.error('Failed to get feedback:', err);
      setAiMode('idle');
    }
  };

  const handleDreaming = async () => {
    const currentScene = scenes[currentSceneIndex];
    if (!currentScene) return;

    setAiMode('streaming');
    setStreamingText('');

    try {
      const previousScenes = scenes
        .slice(0, currentSceneIndex)
        .map(s => s.content)
        .filter(Boolean);

      const response = await fetch('/api/ai/dream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentContent: currentScene.content || '',
          previousScenes,
          storyDna: storyDna,
        }),
      });

      const data = await response.json();
      setDreamingOptions(data.options);
      setAiMode('dreaming');
    } catch (err) {
      console.error('Failed to get dream options:', err);
      setAiMode('idle');
    }
  };

  const handleSelectDreamOption = async (option: DreamingOption) => {
    const currentScene = scenes[currentSceneIndex];
    if (!currentScene) return;

    const newContent = (currentScene.content || '') + '\n\n' + option.opening;
    await handleContentChange(newContent);
    setAiMode('idle');
  };

  const handleSave = async () => {
    // Already auto-saving via handleContentChange
  };

  const handlePrevScene = () => {
    if (currentSceneIndex > 0) {
      setCurrentSceneIndex(currentSceneIndex - 1);
      setAiMode('idle');
    }
  };

  const handleNextScene = async () => {
    if (currentSceneIndex < scenes.length - 1) {
      setCurrentSceneIndex(currentSceneIndex + 1);
      setAiMode('idle');
    } else {
      // Create new scene
      const supabase = getSupabase();
      const { data: newScene } = await (supabase
        .from('scenes') as any)
        .insert({
          project_id: projectId,
          position: scenes.length + 1,
          content: '',
          version_number: 1,
        })
        .select()
        .single();

      if (newScene) {
        setScenes([...scenes, newScene]);
        setCurrentSceneIndex(scenes.length);
      }
    }
  };

  // Load project on mount
  useEffect(() => {
    loadProject();
  }, [projectId, loadProject]);

  // Keyboard shortcuts
  useKeyboard({
    onGetFeedback: handleGetFeedback,
    onDreaming: handleDreaming,
    onSave: handleSave,
    onPrevScene: handlePrevScene,
    onNextScene: handleNextScene,
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-foreground/50">Loading...</div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-400">{error || 'Project not found'}</div>
      </div>
    );
  }

  const currentScene = scenes[currentSceneIndex];

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-950 to-indigo-950">
      {/* Header */}
      <header className="border-b border-white/10 p-4 flex items-center gap-4 glass">
        <Link href="/">
          <ArrowLeft className="w-5 h-5 text-foreground/70 hover:text-foreground cursor-pointer" />
        </Link>
        <div>
          <h1 className="text-xl font-bold">
            <span className="text-gradient">Story Sculptor</span> | {project.title}
          </h1>
          {project.genre && <p className="text-sm text-foreground/50">{project.genre}</p>}
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Editor (Left) */}
        <motion.div
          className="w-1/2 border-r border-white/10"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          {currentScene && (
            <Editor
              sceneId={currentScene.id}
              initialContent={currentScene.content || ''}
              scenePosition={currentSceneIndex + 1}
              totalScenes={scenes.length}
              onContentChange={handleContentChange}
              onGetFeedback={handleGetFeedback}
              onDreaming={handleDreaming}
              onPrevScene={handlePrevScene}
              onNextScene={handleNextScene}
              onSave={handleSave}
              isAIBusy={aiMode === 'streaming'}
            />
          )}
        </motion.div>

        {/* AI Partner (Right) */}
        <motion.div
          className="w-1/2"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <AIPartner
            mode={aiMode}
            teachingNote={teachingNote || undefined}
            dreamingOptions={dreamingOptions || undefined}
            streamingText={streamingText}
            onAcceptNote={() => setAiMode('idle')}
            onDismissNote={() => setAiMode('idle')}
            onSelectDreamOption={handleSelectDreamOption}
          />
        </motion.div>
      </div>

      {/* Story DNA (Bottom) */}
      {storyDna && (
        <StoryDNA
          characters={storyDna.characters as any}
          themes={storyDna.themes as any}
          plotThreads={storyDna.plot_threads as any}
        />
      )}
    </div>
  );
}
