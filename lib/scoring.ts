import type { AIAnalysis } from './schema';

export interface ScoringResult {
  overall_score: number;
  breakdown: {
    market_potential: number;
    competition_level: number;
    execution_difficulty: number;
    monetization_strength: number;
    saturation_index: number;
    qualitative_factors: number;
  };
}

export function calculateScore(analysis: AIAnalysis): ScoringResult {
  // Scores are already in 1-100 scale
  const marketScore = analysis.market_potential;
  const monetizationScore = analysis.monetization_strength;
  const competitionScore = 101 - analysis.competition_level; // Inverse (lower competition = higher score)
  const executionScore = 101 - analysis.execution_difficulty; // Inverse (lower difficulty = higher score)
  const saturationScore = 101 - analysis.saturation_index; // Inverse (lower saturation = higher score)

  // Qualitative factors based on arrays length and content
  const qualitativeScore = Math.min(
    (analysis.strengths.length * 8) +
    (analysis.weaknesses.length * -3) +
    (analysis.risk_factors.length * -3) +
    (analysis.mvp_suggestion.length > 100 ? 15 : 8) +
    (analysis.strategic_advice.length > 200 ? 15 : 8),
    100
  );

  // Weighted average with Iran market focus
  const overall_score = Math.round(
    marketScore * 0.30 +        // Higher weight for market potential in Iran
    monetizationScore * 0.20 +   // Revenue potential
    competitionScore * 0.15 +    // Competition advantage
    executionScore * 0.15 +      // Execution feasibility in Iran
    saturationScore * 0.10 +     // Market saturation
    qualitativeScore * 0.10      // Analysis quality
  );

  return {
    overall_score: Math.max(0, Math.min(100, overall_score)),
    breakdown: {
      market_potential: marketScore,
      competition_level: competitionScore,
      execution_difficulty: executionScore,
      monetization_strength: monetizationScore,
      saturation_index: saturationScore,
      qualitative_factors: Math.round(qualitativeScore),
    },
  };
}