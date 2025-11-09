import { SetupForm } from '@/components/setup/SetupForm';

export default function SetupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950">
      <div className="w-full max-w-xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">
            <span className="text-gradient">Story Sculptor</span>
          </h1>
          <p className="text-foreground/60">Let&apos;s get you set up in less than a minute</p>
        </div>
        <SetupForm />
      </div>
    </div>
  );
}
