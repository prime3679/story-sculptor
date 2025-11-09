'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Lightbulb, ChevronLeft, ChevronRight, Save } from 'lucide-react';
import { getWordCount, debounce } from '@/lib/utils';

interface EditorProps {
  sceneId: string;
  initialContent: string;
  scenePosition: number;
  totalScenes: number;
  onContentChange: (content: string) => void;
  onGetFeedback: () => void;
  onDreaming: () => void;
  onPrevScene: () => void;
  onNextScene: () => void;
  onSave: () => void;
  isAIBusy: boolean;
}

export function Editor({
  initialContent,
  scenePosition,
  totalScenes,
  onContentChange,
  onGetFeedback,
  onDreaming,
  onPrevScene,
  onNextScene,
  onSave,
  isAIBusy,
}: EditorProps) {
  const [content, setContent] = useState(initialContent);
  const [wordCount, setWordCount] = useState(getWordCount(initialContent));
  const [isModified, setIsModified] = useState(false);

  useEffect(() => {
    setContent(initialContent);
    setWordCount(getWordCount(initialContent));
    setIsModified(false);
  }, [initialContent]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    setContent(newContent);
    setWordCount(getWordCount(newContent));
    setIsModified(true);
    debouncedContentChange(newContent);
  };

  const debouncedContentChange = debounce((newContent: string) => {
    onContentChange(newContent);
  }, 500);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onPrevScene}
              disabled={scenePosition === 1}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-sm text-foreground/70">
              Scene {scenePosition} of {totalScenes}
            </span>
            <Button variant="ghost" size="icon" onClick={onNextScene}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
          <div className="text-sm text-foreground/50">{wordCount} words</div>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={onSave}
          disabled={!isModified}
          className={isModified ? 'text-green-400' : ''}
        >
          <Save className="w-4 h-4 mr-2" />
          {isModified ? 'Save' : 'Saved'}
        </Button>
      </div>

      {/* Editor */}
      <div className="flex-1 p-6 overflow-y-auto">
        <Textarea
          value={content}
          onChange={handleChange}
          placeholder="Start writing your scene here..."
          className="min-h-[500px] text-base leading-relaxed border-none bg-transparent resize-none focus-visible:ring-0 focus-visible:ring-offset-0"
        />
      </div>

      {/* Controls */}
      <motion.div
        className="p-4 border-t border-white/10 flex gap-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Button
          variant="gradient"
          onClick={onGetFeedback}
          disabled={isAIBusy || !content.trim()}
          className="flex-1"
        >
          <Sparkles className="w-4 h-4 mr-2" />
          Get Feedback
          <span className="ml-2 text-xs opacity-60">(⌘↵)</span>
        </Button>

        <Button
          variant="secondary"
          onClick={onDreaming}
          disabled={isAIBusy}
          className="flex-1"
        >
          <Lightbulb className="w-4 h-4 mr-2" />
          I&apos;m Stuck
          <span className="ml-2 text-xs opacity-60">(⌘⇧D)</span>
        </Button>
      </motion.div>
    </div>
  );
}
