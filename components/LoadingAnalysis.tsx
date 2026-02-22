'use client';

import { useState, useEffect } from 'react';
import { CheckCircle, Loader2, Sparkles, Brain, TrendingUp } from 'lucide-react';

const steps = [
  {
    id: 'analyzing',
    title: 'تحلیل ایده شما',
    description: 'در حال پردازش ایده استارتاپی شما...',
    icon: Brain,
    duration: 2000,
  },
  {
    id: 'market',
    title: 'تحقیق بازار',
    description: 'ارزیابی پتانسیل بازار و رقابت...',
    icon: TrendingUp,
    duration: 2500,
  },
  {
    id: 'scoring',
    title: 'محاسبه امتیاز',
    description: 'در حال محاسبه امتیاز تحلیل جامع...',
    icon: Sparkles,
    duration: 1500,
  },
];

interface LoadingAnalysisProps {
  onComplete: () => void;
}

export default function LoadingAnalysis({ onComplete }: LoadingAnalysisProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  useEffect(() => {
    const step = steps[currentStep];
    if (!step) return;

    const timer = setTimeout(() => {
      setCompletedSteps(prev => new Set([...prev, currentStep]));

      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        // All steps completed
        setTimeout(onComplete, 1000);
      }
    }, step.duration);

    return () => clearTimeout(timer);
  }, [currentStep, onComplete]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-gray-900/50 border border-gray-800 rounded-xl p-6">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4">
            <Sparkles className="h-5 w-5 text-white animate-pulse" />
          </div>
          <h1 className="text-xl font-bold mb-2 text-white">
            در حال تحلیل ایده شما
          </h1>
          <p className="text-gray-400 leading-relaxed text-sm">
            هوش مصنوعی ما در حال کار برای ارائه بینش‌های دقیق است...
          </p>
        </div>

        <div className="space-y-3 mb-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = completedSteps.has(index);
            const isCurrent = index === currentStep;

            return (
              <div
                key={step.id}
                className={`flex items-center space-x-3 p-3 rounded-lg border transition-all duration-500 ${
                  isCompleted
                    ? 'bg-blue-900/20 border-blue-700/50'
                    : isCurrent
                    ? 'bg-blue-900/30 border-blue-600/50'
                    : 'bg-gray-800/30 border-gray-700/50'
                }`}
              >
                <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
                  isCompleted
                    ? 'text-blue-400'
                    : isCurrent
                    ? 'text-blue-300'
                    : 'text-gray-500'
                }`}>
                  {isCompleted ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : isCurrent ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Icon className="h-4 w-4" />
                  )}
                </div>

                <div className="flex-1">
                  <h3 className={`font-medium text-sm ${
                    isCompleted
                      ? 'text-blue-300'
                      : isCurrent
                      ? 'text-blue-200'
                      : 'text-gray-400'
                  }`}>
                    {step.title}
                  </h3>
                  <p className={`text-xs ${
                    isCompleted
                      ? 'text-blue-400'
                      : isCurrent
                      ? 'text-blue-300'
                      : 'text-gray-500'
                  }`}>
                    {step.description}
                  </p>
                </div>

                {isCurrent && (
                  <div className="flex-shrink-0">
                    <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}

                {isCompleted && (
                  <div className="flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-blue-400" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <div className="inline-flex items-center space-x-2 text-gray-400">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span className="text-xs">لطفا صبر کنید تا ایده شما پردازش شود...</span>
          </div>
        </div>
      </div>
    </div>
  );
}