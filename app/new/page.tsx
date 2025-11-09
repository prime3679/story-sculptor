'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { getSupabase } from '@/lib/supabase';

export default function NewProjectPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    genre: '',
    premise: '',
  });
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setCreating(true);

    try {
      if (!formData.title.trim()) {
        throw new Error('Project title is required');
      }

      const supabase = getSupabase();

      // Create project
      const { data: project, error: projectError } = await (supabase
        .from('projects') as any)
        .insert({
          title: formData.title,
          genre: formData.genre || null,
          premise: formData.premise || null,
          status: 'draft',
        })
        .select()
        .single();

      if (projectError) throw projectError;

      // Create first scene
      await (supabase.from('scenes') as any).insert({
        project_id: project.id,
        position: 1,
        content: '',
        version_number: 1,
      });

      // Redirect to writing interface
      router.push(`/write/${project.id}`);
    } catch (err: any) {
      setError(err.message || 'Failed to create project');
      setCreating(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-2xl"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">
            <span className="text-gradient">Create Your Story</span>
          </h1>
          <p className="text-foreground/60">Every great story starts with a single idea</p>
        </div>

        <Card className="glass border-white/10">
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-6 h-6 text-indigo-400" />
              <CardTitle>New Project</CardTitle>
            </div>
            <CardDescription>
              Tell us about your story. You can always change these details later.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Project Title *</Label>
                <Input
                  id="title"
                  placeholder="The Midnight Garden"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="glass border-white/10 text-lg"
                  autoFocus
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="genre">Genre (Optional)</Label>
                <Input
                  id="genre"
                  placeholder="Fantasy, Mystery, Romance..."
                  value={formData.genre}
                  onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                  className="glass border-white/10"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="premise">Story Premise (Optional)</Label>
                <Textarea
                  id="premise"
                  placeholder="A brief description of your story's main idea..."
                  value={formData.premise}
                  onChange={(e) => setFormData({ ...formData, premise: e.target.value })}
                  className="glass border-white/10 min-h-[120px]"
                />
                <p className="text-xs text-foreground/50">
                  This helps the AI understand your vision and provide better feedback.
                </p>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 rounded-md bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
                >
                  {error}
                </motion.div>
              )}

              <Button
                type="submit"
                variant="gradient"
                size="lg"
                className="w-full"
                disabled={creating}
              >
                {creating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Creating Project...
                  </>
                ) : (
                  'Start Writing'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
