import { z } from 'zod';

// Schema for the form input
export const ideaFormSchema = z.object({
  problem: z.string().min(10, 'Problem description must be at least 10 characters'),
  targetAudience: z.string().min(5, 'Target audience must be at least 5 characters'),
  solution: z.string().min(10, 'Solution description must be at least 10 characters'),
  revenueModel: z.string().min(5, 'Revenue model must be at least 5 characters'),
  geography: z.string().optional(),
  founderSkills: z.string().optional(),
});

// Schema for OpenAI response
export const aiAnalysisSchema = z.object({
  market_potential: z.number().min(1).max(100),
  competition_level: z.number().min(1).max(100),
  execution_difficulty: z.number().min(1).max(100),
  monetization_strength: z.number().min(1).max(100),
  saturation_index: z.number().min(1).max(100),
  // New Iran-focused numeric estimates
  market_size_toman: z.number().optional(),
  first_year_revenue_toman: z.number().optional(),
  monthly_active_users_estimate: z.number().optional(),
  cac_toman: z.number().optional(),
  ltv_toman: z.number().optional(),
  strengths: z.array(z.string()),
  weaknesses: z.array(z.string()),
  risk_factors: z.array(z.string()),
  mvp_suggestion: z.string(),
  strategic_advice: z.string(),
});

// Type exports
export type IdeaFormData = z.infer<typeof ideaFormSchema>;
export type AIAnalysis = z.infer<typeof aiAnalysisSchema>;