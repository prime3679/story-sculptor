import Anthropic from '@anthropic-ai/sdk';

let anthropicInstance: Anthropic | null = null;

export function getAnthropic() {
  if (anthropicInstance) {
    return anthropicInstance;
  }

  // Try to get from environment first
  let apiKey = process.env.ANTHROPIC_API_KEY;

  // Fall back to localStorage if in browser
  if (typeof window !== 'undefined' && !apiKey) {
    const config = localStorage.getItem('story-sculptor-config');
    if (config) {
      const parsed = JSON.parse(config);
      apiKey = parsed.anthropicKey;
    }
  }

  if (!apiKey) {
    throw new Error('Anthropic API key not found. Please complete setup.');
  }

  anthropicInstance = new Anthropic({
    apiKey,
    dangerouslyAllowBrowser: true, // For client-side usage during development
  });

  return anthropicInstance;
}

export function resetAnthropic() {
  anthropicInstance = null;
}

export const CLAUDE_MODEL = 'claude-sonnet-4-20250514';
