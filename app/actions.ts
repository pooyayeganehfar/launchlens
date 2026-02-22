'use server';

import { analyzeIdea } from '@/lib/ai';
import { calculateScore } from '@/lib/scoring';
import type { IdeaFormData } from '@/lib/schema';

export async function analyzeIdeaAction(formData: IdeaFormData) {
  try {
    // Analyze with AI
    const analysis = await analyzeIdea(formData);

    // Calculate score
    const scoring = calculateScore(analysis);

    // Here you could save to database
    // await saveAnalysis({ formData, analysis, scoring });

    return {
      ...analysis,
      scoring,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Server Action Error:', error);
    throw new Error('Failed to analyze idea');
  }
}