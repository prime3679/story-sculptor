import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { buildTeachingPrompt } from '@/lib/prompts';
import { CLAUDE_MODEL } from '@/lib/anthropic';

export async function POST(req: NextRequest) {
  try {
    const { sceneContent, storyDna } = await req.json();

    // Get API key from localStorage via header or environment
    const apiKey = req.headers.get('x-anthropic-key') || process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: 'Anthropic API key not configured' },
        { status: 401 }
      );
    }

    const anthropic = new Anthropic({ apiKey });

    const prompt = buildTeachingPrompt(sceneContent, storyDna);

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

    // Extract JSON from response
    const responseText = message.content[0].type === 'text' ? message.content[0].text : '';

    // Try to parse JSON - look for JSON block if present
    let jsonResponse;
    try {
      // First try direct parse
      jsonResponse = JSON.parse(responseText);
    } catch {
      // Try to extract JSON from markdown code block
      const jsonMatch = responseText.match(/```json\n?([\s\S]*?)\n?```/);
      if (jsonMatch) {
        jsonResponse = JSON.parse(jsonMatch[1]);
      } else {
        // Try to find any JSON object in the text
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
    console.error('Teaching mode error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to get teaching feedback' },
      { status: 500 }
    );
  }
}
