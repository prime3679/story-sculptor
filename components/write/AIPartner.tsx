'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StreamingText } from './StreamingText';
import { Sparkles, Lightbulb, BookOpen, Check, X } from 'lucide-react';
import type { TeachingResponse, DreamingOption } from '@/types';

interface AIPartnerProps {
  mode: 'idle' | 'teaching' | 'dreaming' | 'streaming';
  teachingNote?: TeachingResponse;
  dreamingOptions?: DreamingOption[];
  streamingText?: string;
  onAcceptNote?: () => void;
  onDismissNote?: () => void;
  onSelectDreamOption?: (option: DreamingOption) => void;
}

export function AIPartner({
  mode,
  teachingNote,
  dreamingOptions,
  streamingText,
  onAcceptNote,
  onDismissNote,
  onSelectDreamOption,
}: AIPartnerProps) {
  return (
    <div className="h-full flex flex-col bg-slate-950/50">
      {/* Header */}
      <div className="p-4 border-b border-white/10">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          AI Partner
        </h2>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        <AnimatePresence mode="wait">
          {mode === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-center space-y-4 py-12"
            >
              <BookOpen className="w-12 h-12 text-foreground/30 mx-auto" />
              <p className="text-foreground/50">
                Write your scene, then click &quot;Get Feedback&quot; or press ⌘↵
              </p>
              <p className="text-sm text-foreground/30">
                Or if you&apos;re stuck, click &quot;I&apos;m Stuck&quot; for story direction ideas
              </p>
            </motion.div>
          )}

          {mode === 'streaming' && streamingText && (
            <motion.div
              key="streaming"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="prose prose-invert max-w-none"
            >
              <StreamingText text={streamingText} speed={10} />
            </motion.div>
          )}

          {mode === 'teaching' && teachingNote && (
            <motion.div
              key="teaching"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <Card className="glass border-indigo-500/30">
                <CardHeader>
                  <CardTitle className="text-indigo-400 capitalize">
                    {teachingNote.note_type.replace(/-/g, ' ')}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Feedback:</h4>
                    <p className="text-foreground/80">{teachingNote.feedback}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">The Principle:</h4>
                    <p className="text-foreground/70">{teachingNote.principle}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Example:</h4>
                    <p className="text-foreground/70 italic">{teachingNote.example}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">How to Improve:</h4>
                    <p className="text-foreground/80">{teachingNote.suggestion}</p>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button
                      variant="default"
                      size="sm"
                      onClick={onAcceptNote}
                      className="flex-1"
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Got it!
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={onDismissNote}
                      className="flex-1"
                    >
                      <X className="w-4 h-4 mr-2" />
                      Dismiss
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {mode === 'dreaming' && dreamingOptions && (
            <motion.div
              key="dreaming"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="w-5 h-5 text-yellow-400" />
                <h3 className="font-semibold">Story Directions</h3>
              </div>

              {dreamingOptions.map((option, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card
                    className="glass border-purple-500/30 cursor-pointer hover:border-purple-500/60 transition-all hover:scale-[1.02]"
                    onClick={() => onSelectDreamOption?.(option)}
                  >
                    <CardHeader>
                      <CardTitle className="text-base">{option.label}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-foreground/70">{option.opening}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
