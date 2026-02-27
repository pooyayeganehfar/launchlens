import type { AIAnalysis } from './schema';
import { normalizeMarketSize, normalizeRevenue, normalizeMAU, normalizeCAC, normalizeLtvCac } from './benchmarks';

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
  // Base scores are in 1-100 scale from AI
  // Use numeric estimates and Iran benchmarks to refine normalized sub-scores
  const marketScoreFromEstimate = normalizeMarketSize(analysis.market_size_toman);
  const marketScore = Math.round((analysis.market_potential + marketScoreFromEstimate) / 2);

  const monetizationRevenueScore = normalizeRevenue(analysis.first_year_revenue_toman);
  const monetizationScore = Math.round((analysis.monetization_strength + monetizationRevenueScore) / 2);

  const competitionScore = 101 - analysis.competition_level; // Inverse (lower competition = higher score)
  const executionScore = 101 - analysis.execution_difficulty; // Inverse (lower difficulty = higher score)
  const saturationScore = 101 - analysis.saturation_index; // Inverse (lower saturation = higher score)

  // Qualitative factors based on arrays length and content
  const qualitativeScore = Math.min(
    (analysis.strengths.length * 8) +
    (analysis.weaknesses.length * -3) +
    (analysis.risk_factors.length * -3) +
    (analysis.mvp_suggestion.length > 100 ? 15 : 8) +
    (analysis.strategic_advice.length > 200 ? 15 : 8) +
    (analysis.monthly_active_users_estimate ? normalizeMAU(analysis.monthly_active_users_estimate) * 0.05 : 0) +
    (analysis.cac_toman ? normalizeCAC(analysis.cac_toman) * 0.05 : 0) +
    (analysis.ltv_toman && analysis.cac_toman ? normalizeLtvCac(analysis.ltv_toman, analysis.cac_toman) * 0.05 : 0),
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