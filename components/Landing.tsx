'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Target, TrendingUp, Shield } from 'lucide-react';
import LoadingAnalysis from './LoadingAnalysis';
import { analyzeIdeaAction } from '@/app/actions';
import type { IdeaFormData } from '@/lib/schema';

export default function Landing() {
  const [idea, setIdea] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async () => {
    if (!idea.trim()) return;

    setIsLoading(true);
    try {
      const formData: IdeaFormData = {
        problem: idea,
        targetAudience: '',
        solution: '',
        revenueModel: '',
      };

      const result = await analyzeIdeaAction(formData);
      sessionStorage.setItem('analysisResult', JSON.stringify(result));
      router.push('/results');
    } catch (error) {
      console.error('Analysis error:', error);
      alert('تحلیل ناموفق بود. لطفا دوباره تلاش کنید.');
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <LoadingAnalysis onComplete={() => {}} />;
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-2xl mx-auto">
          {/* Logo */}
          <div className="text-center mb-12 md:mb-16">
            <div className="mb-4">
              <span className="text-2xl font-bold text-blue-100">
                LaunchLens
              </span>
            </div>
          </div>

          {/* Hero Section */}
          <div className="text-center mb-12 md:mb-16">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight text-white max-w-xl mx-auto">
              ایده استارتاپی خود را
              <br />
              <span className="text-blue-400">ارزیابی کنید</span>
            </h1>
            <p className="text-base text-gray-400 mb-6 max-w-lg mx-auto leading-relaxed">
              با کمک هوش مصنوعی، ایده خود را تحلیل کرده و امتیازدهی دریافت کنید.
            </p>
          </div>

          {/* Input Section */}
          <div className="mb-16 md:mb-20">
            <div className="text-center mb-6">
              <h2 className="text-lg font-medium mb-2 text-white">
                ایده خود را توصیف کنید
              </h2>
              <p className="text-gray-400 text-sm mb-4">
                هرچه دقیق‌تر بنویسید، تحلیل بهتری دریافت خواهید کرد
              </p>
            </div>

            <div className="max-w-2xl mx-auto">
              <Textarea
                placeholder="مثال: پلتفرمی می‌سازم که به کسب‌وکارهای کوچک کمک می‌کند محتوای شبکه‌های اجتماعی خود را با استفاده از هوش مصنوعی مدیریت کنند..."
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                className="min-h-[100px] text-sm resize-none bg-gray-800 border-gray-700 text-white placeholder-gray-500 rounded-lg focus:border-blue-400 focus:ring-blue-400/20 transition-colors"
                disabled={isLoading}
              />

              <div className="flex justify-center mt-4">
                <Button
                  onClick={handleSubmit}
                  disabled={!idea.trim() || isLoading}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg px-6 py-2 transition-colors"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      در حال تحلیل...
                    </>
                  ) : (
                    <>
                      تحلیل ایده من
                      <Sparkles className="mr-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-900/30 border border-gray-800 rounded-lg p-4 hover:bg-gray-900/50 transition-colors">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mb-3">
                <Target className="h-4 w-4 text-white" />
              </div>
              <h3 className="font-medium mb-2 text-white text-sm">اعتبارسنجی بازار</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                پتانسیل بازار، سطح رقابت و شاخص اشباع را ارزیابی کنید
              </p>
            </div>

            <div className="bg-gray-900/30 border border-gray-800 rounded-lg p-4 hover:bg-gray-900/50 transition-colors">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mb-3">
                <TrendingUp className="h-4 w-4 text-white" />
              </div>
              <h3 className="font-medium mb-2 text-white text-sm">امتیازدهی استراتژیک</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                امتیاز جامع بر اساس عوامل مختلف دریافت کنید
              </p>
            </div>

            <div className="bg-gray-900/30 border border-gray-800 rounded-lg p-4 hover:bg-gray-900/50 transition-colors">
              <div className="w-8 h-8 bg-blue-400 rounded-lg flex items-center justify-center mb-3">
                <Shield className="h-4 w-4 text-white" />
              </div>
              <h3 className="font-medium mb-2 text-white text-sm">ارزیابی ریسک</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                ریسک‌ها و نقاط ضعف را شناسایی کنید
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-16 bg-black">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-gray-500 text-xs">
            <p>ساخته شده با ❤️ برای کارآفرینان ایرانی</p>
          </div>
        </div>
      </footer>
    </div>
  );
}