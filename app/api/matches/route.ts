import { NextResponse } from 'next/server';
import { getMatches, updateMatches } from '@/lib/mock-data/soccer-matches';

export async function GET() {
  try {
    // Get and update matches
    const matches = updateMatches();

    return NextResponse.json({ matches });
  } catch (error) {
    console.error('Error fetching matches:', error);
    return NextResponse.json(
      { error: 'Failed to fetch matches' },
      { status: 500 }
    );
  }
}