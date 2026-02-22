'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  TrendingUp,
  DollarSign,
  Trophy,
  Wrench,
  BarChart3,
  Brain,
  CheckCircle,
  AlertTriangle,
  Lightbulb,
  Target
} from 'lucide-react';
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
            نتایج تحلیل ایده شما
          </h1>
          <p className="text-sm text-gray-400 leading-relaxed">
            تحلیل جامع و هوشمند از ایده استارتاپی شما با استفاده از هوش مصنوعی
          </p>
        </div>

        {/* Overall Score */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 md:p-8">
          <div className="text-right">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-xl mb-4 ml-auto">
              <span className="text-2xl font-bold text-white">{scoring.overall_score}</span>
            </div>
            <h2 className="text-xl font-bold mb-2 text-white">
              امتیاز کلی: {scoring.overall_score} از ۱۰۰
            </h2>
            <p className="text-gray-400 mb-4 leading-relaxed text-sm">
              بر اساس تحلیل پتانسیل بازار، سطح رقابت، قابلیت اجرا و سایر عوامل کلیدی
            </p>
            <div className="w-full bg-gray-800 rounded-full h-2 mb-2">
              <div
                className="h-2 bg-blue-600 rounded-full transition-all duration-1000"
                style={{ width: `${scoring.overall_score}%` }}
              />
            </div>
          </div>
        </div>

        {/* Scores Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center space-x-6 mb-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1 text-right">
                <h3 className="font-medium text-sm text-white">
                  پتانسیل بازار
                </h3>
                <p className="text-gray-400 text-xs">
                  امتیاز: {scoring.breakdown.market_potential} از ۱۰۰
                </p>
              </div>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2">
              <div
                className="h-2 bg-blue-600 rounded-full"
                style={{ width: `${scoring.breakdown.market_potential}%` }}
              />
            </div>
          </div>

          <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center space-x-6 mb-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1 text-right">
                <h3 className="font-medium text-sm text-white">
                  قدرت درآمدزایی
                </h3>
                <p className="text-gray-400 text-xs">
                  امتیاز: {scoring.breakdown.monetization_strength} از ۱۰۰
                </p>
              </div>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2">
              <div
                className="h-2 bg-blue-500 rounded-full"
                style={{ width: `${scoring.breakdown.monetization_strength}%` }}
              />
            </div>
          </div>

          <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center space-x-6 mb-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                <Trophy className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1 text-right">
                <h3 className="font-medium text-sm text-white">
                  سطح رقابت
                </h3>
                <p className="text-gray-400 text-xs">
                  امتیاز: {scoring.breakdown.competition_level} از ۱۰۰
                </p>
              </div>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2">
              <div
                className="h-2 bg-blue-400 rounded-full"
                style={{ width: `${scoring.breakdown.competition_level}%` }}
              />
            </div>
          </div>

          <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center space-x-6 mb-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                <Wrench className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1 text-right">
                <h3 className="font-medium text-sm text-white">
                  دشواری اجرا
                </h3>
                <p className="text-gray-400 text-xs">
                  امتیاز: {scoring.breakdown.execution_difficulty} از ۱۰۰
                </p>
              </div>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2">
              <div
                className="h-2 bg-blue-300 rounded-full"
                style={{ width: `${scoring.breakdown.execution_difficulty}%` }}
              />
            </div>
          </div>

          <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center space-x-6 mb-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                <BarChart3 className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1 text-right">
                <h3 className="font-medium text-sm text-white">
                  شاخص اشباع بازار
                </h3>
                <p className="text-gray-400 text-xs">
                  امتیاز: {scoring.breakdown.saturation_index} از ۱۰۰
                </p>
              </div>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2">
              <div
                className="h-2 bg-red-600 rounded-full"
                style={{ width: `${scoring.breakdown.saturation_index}%` }}
              />
            </div>
          </div>

          <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center space-x-6 mb-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1 text-right">
                <h3 className="font-medium text-sm text-white">
                  تحلیل هوش مصنوعی
                </h3>
                <p className="text-gray-400 text-xs">
                  امتیازات خام تحلیل
                </p>
              </div>
            </div>
            <div className="text-xs text-gray-500 space-y-1 mt-2">
              <p>بازار: {analysis.market_potential}/10</p>
              <p>رقابت: {analysis.competition_level}/10</p>
              <p>اجرا: {analysis.execution_difficulty}/10</p>
            </div>
          </div>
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