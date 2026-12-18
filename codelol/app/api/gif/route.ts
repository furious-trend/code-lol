import { NextResponse } from 'next/server';
import { getResultGif } from '@/lib/localGifs';
import { normalizeHumorPreference } from '@/lib/humorLanguages';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mood = searchParams.get('mood'); // 'right' | 'wrong'
  const preference = searchParams.get('preference'); // 'general' | 'tamil' | 'kannada' | 'malayalam' | 'telugu' | 'hindi'

  if (!mood || !preference) {
    return NextResponse.json({ error: 'mood and preference required' }, { status: 400 });
  }

  if (mood !== 'right' && mood !== 'wrong') {
    return NextResponse.json({ error: 'Invalid mood' }, { status: 400 });
  }

  try {
    const normalizedPref = normalizeHumorPreference(preference);
    const url = getResultGif(mood === 'right', normalizedPref);
    if (!url) {
      return NextResponse.json({ url: '/default-meme.gif' });
    }
    return NextResponse.json({ url });
  } catch (error) {
    console.error('Error in meme API:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
