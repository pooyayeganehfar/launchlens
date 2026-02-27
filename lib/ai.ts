import OpenAI from 'openai';
import { aiAnalysisSchema, type IdeaFormData } from './schema';

const openai = new OpenAI({
  apiKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJrZXkiOiI2OTlhMWIzNDgzZDIxOGM3MjdjMjljOTEiLCJ0eXBlIjoiYWlfa2V5IiwiaWF0IjoxNzcxNzA3MTg4fQ.-_28kLTZHI8sElUnTV114AohsBf4OcQcaVxNPwyGzDw',
  baseURL: 'https://ai.liara.ir/api/6998c291855a5caf1f44965c/v1',
});

const ANALYSIS_PROMPT = `
You are an expert startup analyst specializing in the Iranian market with deep knowledge of local business environment, regulations, consumer behavior, and startup ecosystem. Provide a comprehensive, Iran-focused analysis of the following startup idea in JSON format.

Startup Idea Details:
- Problem: {problem}
- Target Audience: {target_audience}
- Solution: {solution}
- Revenue Model: {revenue_model}
- Geography: {geography}
- Founder Skills: {founder_skills}

Provide your analysis in this exact JSON structure:
{
  "market_potential": number (1-100, where 100 is highest potential in Iranian market),
  "competition_level": number (1-100, where 100 is most competitive in Iran),
  "execution_difficulty": number (1-100, where 100 is most difficult considering Iranian regulations and infrastructure),
  "monetization_strength": number (1-100, where 100 is strongest considering Iranian payment systems and consumer spending),
  "saturation_index": number (1-100, where 100 is most saturated in Iranian market),
    "market_size_toman": number (approximate total addressable market in Toman),
    "first_year_revenue_toman": number (realistic first-year revenue estimate in Toman),
    "monthly_active_users_estimate": number (MAU realistic estimate),
    "cac_toman": number (estimated customer acquisition cost in Toman),
    "ltv_toman": number (estimated customer lifetime value in Toman),
  "strengths": array of strings (5-7 detailed key strengths with Iran-specific explanations in Persian),
  "weaknesses": array of strings (5-7 detailed key weaknesses with Iran market context in Persian),
  "risk_factors": array of strings (3-5 major risks including regulatory, economic, and market-specific risks in Iran in Persian),
  "mvp_suggestion": string (detailed MVP recommendation with Iran-specific features, local payment integration, and realistic timeline in Persian),
  "strategic_advice": string (comprehensive strategic guidance with step-by-step action plan tailored for Iranian startup ecosystem in Persian)
}

Be extremely analytical and data-driven. Focus specifically on Iranian market conditions, local competition, regulatory environment (including sanctions impact), payment systems (Zarinpal, IDPay, etc.), consumer behavior, infrastructure limitations, and startup ecosystem. Include specific market size estimates for Iran, competitive analysis of local players, technical requirements considering local infrastructure, financial projections in IRR/Toman, and actionable recommendations for Iranian entrepreneurs. All text responses must be in Persian (Farsi) language and provide thorough, practical explanations that help with idea validation and launch planning.
`;

export async function analyzeIdea(formData: IdeaFormData) {
  try {
    const prompt = ANALYSIS_PROMPT
      .replace('{problem}', formData.problem)
      .replace('{target_audience}', formData.targetAudience)
      .replace('{solution}', formData.solution)
      .replace('{revenue_model}', formData.revenueModel)
      .replace('{geography}', formData.geography || 'Global')
      .replace('{founder_skills}', formData.founderSkills || 'Not specified');

    const response = await openai.chat.completions.create({
      model: 'qwen/qwen3-235b-a22b-thinking-2507',
      messages: [
        {
          role: 'system',
          content: 'You are a startup evaluation expert. Always respond with valid JSON matching the exact schema provided.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 4000,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    // Parse and validate the JSON response
    const analysis = JSON.parse(content);
    const validatedAnalysis = aiAnalysisSchema.parse(analysis);

    return validatedAnalysis;
  } catch (error) {
    console.error('AI Analysis Error:', error);
    throw new Error('Failed to analyze the idea. Please try again.');
  }
}