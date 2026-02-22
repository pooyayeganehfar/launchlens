# LaunchLens - AI Startup Idea Evaluator

An AI-powered platform for evaluating startup ideas with structured analysis, scoring, and actionable feedback.

## Features

- **Multi-step Form**: Collect comprehensive startup idea details
- **AI Analysis**: OpenAI-powered evaluation with structured JSON output
- **Scoring System**: Weighted scoring algorithm (0-100 scale)
- **Results Dashboard**: Visual breakdown of analysis and recommendations
- **History Tracking**: Save and review past analyses
- **Modern UI**: Built with shadcn/ui and Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 16 (App Router), TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui
- **AI**: OpenAI API (GPT-4)
- **Validation**: Zod
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React

## Getting Started

1. **Clone and Install**:
   ```bash
   git clone <repository-url>
   cd launchlens
   npm install
   ```

2. **Environment Setup**:
   ```bash
   cp .env.example .env.local
   ```

   The AI functionality is configured to use Liara AI API. No additional environment variables are required as the API credentials are configured directly in the code.

   Optional environment variables (if you want to override the default Liara AI configuration):
   ```
   LIARA_AI_API_KEY=your_liara_ai_api_key
   LIARA_AI_BASE_URL=your_liara_ai_base_url
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

4. **Open** [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── actions.ts          # Server actions
├── analyze/            # Analysis form page
├── dashboard/          # History dashboard
├── results/            # Results display
├── layout.tsx          # Root layout with navigation
└── page.tsx            # Landing page

components/
├── ui/                 # shadcn/ui components
├── AnalyzeForm.tsx     # Multi-step form
├── Landing.tsx         # Landing page
└── Results.tsx         # Results display

lib/
├── ai.ts               # OpenAI integration
├── schema.ts           # Zod schemas
├── scoring.ts          # Scoring logic
└── utils.ts            # Utility functions
```

## API Usage

The AI analysis uses OpenAI's GPT-4 with a structured prompt that returns JSON with:
- Market potential (1-10)
- Competition level (1-10)
- Execution difficulty (1-10)
- Monetization strength (1-10)
- Saturation index (1-10)
- Strengths, weaknesses, risk factors
- MVP suggestion and strategic advice

## Scoring Algorithm

Overall score = weighted average:
- Market Potential: 25%
- Monetization Strength: 20%
- Competition Level: 15% (inverse)
- Execution Difficulty: 15% (inverse)
- Saturation Index: 10% (inverse)
- Qualitative Factors: 15%

## Deployment

Deploy to Vercel, Netlify, or any Node.js hosting platform.

Make sure to set environment variables in your deployment platform.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
