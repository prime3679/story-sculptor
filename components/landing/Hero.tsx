'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Sparkles, BookOpen, Lightbulb } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950">
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(99, 102, 241, 0.3) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(139, 92, 246, 0.3) 0%, transparent 50%)',
              'radial-gradient(circle at 50% 80%, rgba(99, 102, 241, 0.3) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(99, 102, 241, 0.3) 0%, transparent 50%)',
            ],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-200">AI-Powered Writing Companion</span>
          </motion.div>

          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-gradient">Story Sculptor</span>
            <br />
            <span className="text-foreground/90">Craft Your Masterpiece</span>
          </h1>

          <p className="text-xl md:text-2xl text-foreground/70 mb-12 max-w-3xl mx-auto leading-relaxed">
            A beautiful AI writing tool that teaches storytelling craft while helping you create
            novels and stories. Write with confidence, learn from every scene.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/setup">
              <Button variant="gradient" size="lg" className="text-lg px-8 py-6">
                Start Writing
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6">
              Watch Demo
            </Button>
          </div>

          {/* Feature highlights */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div className="glass rounded-xl p-6">
              <BookOpen className="w-8 h-8 text-indigo-400 mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Teaching Mode</h3>
              <p className="text-foreground/60 text-sm">
                Get expert feedback on every scene. Learn craft principles from world-class
                editors.
              </p>
            </div>

            <div className="glass rounded-xl p-6">
              <Lightbulb className="w-8 h-8 text-purple-400 mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Dreaming Mode</h3>
              <p className="text-foreground/60 text-sm">
                Stuck? Get three unique story directions to spark your creativity.
              </p>
            </div>

            <div className="glass rounded-xl p-6">
              <Sparkles className="w-8 h-8 text-pink-400 mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Story DNA</h3>
              <p className="text-foreground/60 text-sm">
                Track characters, themes, and plot threads automatically as you write.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
