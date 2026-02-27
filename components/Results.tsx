'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle, AlertTriangle, Lightbulb, Target } from 'lucide-react';
import DonutChart from './DonutChart';
import type { AIAnalysis } from '@/lib/schema';
import { calculateScore, type ScoringResult } from '@/lib/scoring';

export default function Results() {
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [scoring, setScoring] = useState<ScoringResult | null>(null);

  useEffect(() => {
    const result = sessionStorage.getItem('analysisResult');
    if (result) {
      const parsed = JSON.parse(result);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAnalysis(parsed);
      setScoring(calculateScore(parsed));
    }
  }, []);

  if (!analysis || !scoring) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">تحلیلی یافت نشد</h2>
          <Link href="/">
            <Button>شروع تحلیل جدید</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black p-4 md:p-6">
      <div className="max-w-4xl mx-auto space-y-8 md:space-y-10">
        {/* Header */}
        <div className="text-right">
          <h1 className="text-2xl md:text-3xl font-bold mb-2 text-white">
            نتایج تحلیل
          </h1>
          <p className="text-sm text-gray-400 leading-relaxed">خلاصهٔ سریع و قابل اجرا</p>
        </div>

        {/* Overall Score */}
        <div className="bg-gradient-to-br from-gray-900/80 via-gray-900/60 to-blue-900/20 border border-gray-700/50 rounded-3xl p-8 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left: Score Visualization */}
            <div className="flex items-center justify-center md:justify-start">
              <div className="relative">
                <div className="w-40 h-40 rounded-full bg-gradient-to-br from-blue-600/30 to-cyan-500/20 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl font-black text-white">{scoring.overall_score}</div>
                    <div className="text-gray-300 text-xs mt-2">از ۱۰۰</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Details */}
            <div className="text-right">
              <h2 className="text-3xl font-bold mb-3 text-white leading-tight">
                امتیاز کلی
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-cyan-400 ml-auto mb-4 rounded-full"></div>
              <p className="text-gray-300 mb-6 leading-relaxed text-sm">
                خلاصهٔ جامع از پتانسیل بازار، درآمدزایی، قابلیت اجرا و رقابت‌پذیری
              </p>
              {/* Market estimates */}
              <div className="text-right text-xs text-gray-400 space-y-2">
                {analysis.market_size_toman ? (
                  <p>اندازه بازار (تقریباً): {analysis.market_size_toman.toLocaleString()} تومان</p>
                ) : null}
                {analysis.first_year_revenue_toman ? (
                  <p>برآورد درآمد سال اول: {analysis.first_year_revenue_toman.toLocaleString()} تومان</p>
                ) : null}
                {analysis.monthly_active_users_estimate ? (
                  <p>کاربران فعال ماهانه (برآورد): {analysis.monthly_active_users_estimate.toLocaleString()}</p>
                ) : null}
                {(analysis.cac_toman || analysis.ltv_toman) ? (
                  <p>
                    {analysis.cac_toman ? `CAC: ${analysis.cac_toman.toLocaleString()} تومان` : ''}
                    {analysis.cac_toman && analysis.ltv_toman ? ' — ' : ''}
                    {analysis.ltv_toman ? `LTV: ${analysis.ltv_toman.toLocaleString()} تومان` : ''}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        {/* Scores Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { key: 'market_potential', label: 'پتانسیل بازار', value: scoring.breakdown.market_potential, color: '#06b6d4' },
            { key: 'monetization_strength', label: 'درآمدزایی', value: scoring.breakdown.monetization_strength, color: '#38bdf8' },
            { key: 'competition_level', label: 'سطح رقابت', value: scoring.breakdown.competition_level, color: '#60a5fa' },
            { key: 'execution_difficulty', label: 'قابلیت اجرا', value: scoring.breakdown.execution_difficulty, color: '#7dd3fc' },
            { key: 'saturation_index', label: 'اشباع بازار', value: scoring.breakdown.saturation_index, color: '#f97316' },
            { key: 'qualitative_factors', label: 'کیفیت تحلیل', value: scoring.breakdown.qualitative_factors, color: '#34d399' },
          ].map((m) => (
            <div key={m.key} className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 min-h-[180px] flex items-center gap-4 hover:bg-gray-900/50 transition-colors">
              <div className="w-28 flex-shrink-0">
                <DonutChart percentage={m.value} size={84} strokeWidth={10} color={m.color} />
              </div>
              <div className="flex-1 text-right">
                <h3 className="font-medium text-sm text-white">{m.label}</h3>
                <p className="text-gray-400 text-xs mt-1">{m.value} از ۱۰۰</p>
              </div>
            </div>
          ))}
        </div>

        {/* Strengths and Weaknesses */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-4">
            <h3 className="text-lg font-semibold mb-3 text-blue-400 flex items-center justify-end">
              <span className="ml-2">نقاط قوت</span>
              <CheckCircle className="h-5 w-5" />
            </h3>
            <ul className="space-y-2">
              {analysis.strengths.map((strength, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0 ml-2"></div>
                  <p className="text-gray-300 leading-relaxed text-sm text-right">
                    {strength}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-4">
            <h3 className="text-lg font-semibold mb-3 text-red-400 flex items-center justify-end">
              <span className="ml-2">نقاط ضعف</span>
              <AlertTriangle className="h-5 w-5" />
            </h3>
            <ul className="space-y-2">
              {analysis.weaknesses.map((weakness, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 flex-shrink-0 ml-2"></div>
                  <p className="text-gray-300 leading-relaxed text-sm text-right">
                    {weakness}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Risk Factors */}
        <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-4">
          <h3 className="text-lg font-semibold mb-3 text-red-400 flex items-center justify-end">
            <span className="ml-2">عوامل ریسک</span>
            <AlertTriangle className="h-5 w-5" />
          </h3>
          <ul className="space-y-2">
            {analysis.risk_factors.map((risk, index) => (
              <li key={index} className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 flex-shrink-0 ml-2"></div>
                <p className="text-gray-300 leading-relaxed text-sm text-right">
                  {risk}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Recommendations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-4">
            <h3 className="text-lg font-semibold mb-3 text-blue-400 flex items-center justify-end">
              <span className="ml-2">پیشنهاد محصول اولیه</span>
              <Target className="h-5 w-5" />
            </h3>
            <p className="text-gray-300 leading-relaxed text-sm text-right">
              {analysis.mvp_suggestion}
            </p>
          </div>

          <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-4">
            <h3 className="text-lg font-semibold mb-3 text-blue-500 flex items-center justify-end">
              <span className="ml-2">مشاوره استراتژیک</span>
              <Lightbulb className="h-5 w-5" />
            </h3>
            <p className="text-gray-300 leading-relaxed text-sm text-right">
              {analysis.strategic_advice}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center mt-6">
          <Link href="/">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6 py-2 font-medium transition-colors">
              تحلیل ایده دیگر
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}