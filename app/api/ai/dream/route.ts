import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { buildDreamingPrompt } from '@/lib/prompts';
import { CLAUDE_MODEL } from '@/lib/anthropic';

export async function POST(req: NextRequest) {
  try {
    const { currentContent, previousScenes, storyDna } = await req.json();

    const apiKey = req.headers.get('x-anthropic-key') || process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: 'Anthropic API key not configured' },
        { status: 401 }
      );
    }

    const anthropic = new Anthropic({ apiKey });

    const prompt = buildDreamingPrompt(currentContent, previousScenes, storyDna);

    const message = await anthropic.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 2000,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const responseText = message.content[0].type === 'text' ? message.content[0].text : '';

    let jsonResponse;
    try {
      jsonResponse = JSON.parse(responseText);
    } catch {
      const jsonMatch = responseText.match(/```json\n?([\s\S]*?)\n?```/);
      if (jsonMatch) {
        jsonResponse = JSON.parse(jsonMatch[1]);
      } else {
        const objectMatch = responseText.match(/\{[\s\S]*\}/);
        if (objectMatch) {
          jsonResponse = JSON.parse(objectMatch[0]);
        } else {
          throw new Error('No valid JSON found in response');
        }
      }
    }

    return NextResponse.json(jsonResponse);
  } catch (error: any) {
    console.error('Dreaming mode error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to get dream options' },
      { status: 500 }
    );
  }
}
