import { createClient } from '@supabase/supabase-js';

let supabaseInstance: ReturnType<typeof createClient> | null = null;

export function getSupabase() {
  if (supabaseInstance) {
    return supabaseInstance;
  }

  // Try to get from environment first
  let supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  let supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Fall back to localStorage if in browser
  if (typeof window !== 'undefined' && (!supabaseUrl || !supabaseKey)) {
    const config = localStorage.getItem('story-sculptor-config');
    if (config) {
      const parsed = JSON.parse(config);
      supabaseUrl = parsed.supabaseUrl;
      supabaseKey = parsed.supabaseKey;
    }
  }

  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Supabase configuration not found. Please complete setup.');
  }

  supabaseInstance = createClient(supabaseUrl, supabaseKey);
  return supabaseInstance;
}

export function resetSupabase() {
  supabaseInstance = null;
}
