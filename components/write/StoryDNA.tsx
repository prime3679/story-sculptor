'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp, Users, Sparkles, GitBranch } from 'lucide-react';
import type { Character, PlotThread } from '@/types';

interface StoryDNAProps {
  characters: Character[];
  themes: string[];
  plotThreads: PlotThread[];
  isUpdating?: boolean;
}

export function StoryDNA({ characters, themes, plotThreads, isUpdating }: StoryDNAProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <motion.div
      className="border-t border-white/10 bg-slate-950/70"
      initial={{ height: 0 }}
      animate={{ height: 'auto' }}
    >
      <div className="p-4 flex items-center justify-between cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="flex items-center gap-2">
          <Sparkles className={`w-5 h-5 text-purple-400 ${isUpdating ? 'animate-pulse-glow' : ''}`} />
          <h3 className="font-semibold">Story DNA</h3>
          {isUpdating && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-xs text-purple-400"
            >
              Updating...
            </motion.span>
          )}
        </div>
        <Button variant="ghost" size="sm">
          {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </Button>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 pt-0"
          >
            {/* Characters */}
            <Card className="glass border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Users className="w-4 h-4 text-indigo-400" />
                  Characters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {characters.length === 0 ? (
                  <p className="text-xs text-foreground/40">No characters yet</p>
                ) : (
                  characters.map((char, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="space-y-1"
                    >
                      <div className="font-medium text-sm">{char.name}</div>
                      <div className="flex flex-wrap gap-1">
                        {char.traits.map((trait, i) => (
                          <span
                            key={i}
                            className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300"
                          >
                            {trait}
                          </span>
                        ))}
                      </div>
                      {char.arc_status && (
                        <p className="text-xs text-foreground/60">{char.arc_status}</p>
                      )}
                    </motion.div>
                  ))
                )}
              </CardContent>
            </Card>

            {/* Themes */}
            <Card className="glass border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  Themes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {themes.length === 0 ? (
                  <p className="text-xs text-foreground/40">No themes yet</p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {themes.map((theme, idx) => (
                      <motion.span
                        key={idx}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        className="text-sm px-3 py-1 rounded-full bg-purple-500/20 text-purple-300"
                      >
                        {theme}
                      </motion.span>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Plot Threads */}
            <Card className="glass border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <GitBranch className="w-4 h-4 text-pink-400" />
                  Plot Threads
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {plotThreads.length === 0 ? (
                  <p className="text-xs text-foreground/40">No plot threads yet</p>
                ) : (
                  plotThreads.map((thread, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="space-y-1"
                    >
                      <div className="text-sm">{thread.thread}</div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full ${
                            thread.status === 'active'
                              ? 'bg-green-500/20 text-green-300'
                              : thread.status === 'resolved'
                              ? 'bg-blue-500/20 text-blue-300'
                              : 'bg-yellow-500/20 text-yellow-300'
                          }`}
                        >
                          {thread.status}
                        </span>
                        <span className="text-xs text-foreground/40">
                          {thread.scenes.length} scene{thread.scenes.length !== 1 ? 's' : ''}
                        </span>
                      </div>
                    </motion.div>
                  ))
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
