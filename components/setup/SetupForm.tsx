'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Loader2, Key } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function SetupForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    anthropicKey: '',
    supabaseUrl: '',
    supabaseKey: '',
  });
  const [testing, setTesting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setTesting(true);

    try {
      // Validate inputs
      if (!formData.anthropicKey || !formData.supabaseUrl || !formData.supabaseKey) {
        throw new Error('All fields are required');
      }

      // Test Supabase connection
      const supabaseTest = await fetch(formData.supabaseUrl + '/rest/v1/', {
        headers: {
          apikey: formData.supabaseKey,
          Authorization: `Bearer ${formData.supabaseKey}`,
        },
      });

      if (!supabaseTest.ok) {
        throw new Error('Invalid Supabase credentials');
      }

      // Save to localStorage
      localStorage.setItem('story-sculptor-config', JSON.stringify(formData));

      // Show success animation
      setSuccess(true);

      // Redirect after animation
      setTimeout(() => {
        router.push('/new');
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Connection test failed');
      setTesting(false);
    }
  };

  if (success) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="flex flex-col items-center justify-center gap-4 p-12"
      >
        <CheckCircle2 className="w-20 h-20 text-green-500" />
        <h2 className="text-2xl font-bold">Setup Complete!</h2>
        <p className="text-foreground/60">Redirecting to create your first project...</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="glass border-white/10">
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <Key className="w-6 h-6 text-indigo-400" />
            <CardTitle>Configure Story Sculptor</CardTitle>
          </div>
          <CardDescription>
            Enter your API keys to get started. Your keys are stored locally and never leave your
            browser.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="anthropicKey">Anthropic API Key</Label>
              <Input
                id="anthropicKey"
                type="password"
                placeholder="sk-ant-..."
                value={formData.anthropicKey}
                onChange={(e) => setFormData({ ...formData, anthropicKey: e.target.value })}
                className="glass border-white/10"
              />
              <p className="text-xs text-foreground/50">
                Get your key from{' '}
                <a
                  href="https://console.anthropic.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-400 hover:underline"
                >
                  console.anthropic.com
                </a>
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="supabaseUrl">Supabase URL</Label>
              <Input
                id="supabaseUrl"
                type="url"
                placeholder="https://xxx.supabase.co"
                value={formData.supabaseUrl}
                onChange={(e) => setFormData({ ...formData, supabaseUrl: e.target.value })}
                className="glass border-white/10"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="supabaseKey">Supabase Anon Key</Label>
              <Input
                id="supabaseKey"
                type="password"
                placeholder="eyJhbG..."
                value={formData.supabaseKey}
                onChange={(e) => setFormData({ ...formData, supabaseKey: e.target.value })}
                className="glass border-white/10"
              />
              <p className="text-xs text-foreground/50">
                Get your project credentials from{' '}
                <a
                  href="https://supabase.com/dashboard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-400 hover:underline"
                >
                  Supabase Dashboard
                </a>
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
              disabled={testing}
            >
              {testing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Testing Connection...
                </>
              ) : (
                'Save & Continue'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
