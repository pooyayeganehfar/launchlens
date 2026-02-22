'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { analyzeIdeaAction } from '@/app/actions';
import type { IdeaFormData } from '@/lib/schema';

const steps = [
  { title: 'Problem', description: 'Describe the problem you\'re solving' },
  { title: 'Audience', description: 'Who is your target audience?' },
  { title: 'Solution', description: 'What\'s your proposed solution?' },
  { title: 'Revenue', description: 'How will you make money?' },
  { title: 'Optional Details', description: 'Additional information (optional)' },
];

export default function AnalyzeForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<IdeaFormData>>({});
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const updateFormData = (field: keyof IdeaFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    if (!formData.problem || !formData.targetAudience || !formData.solution || !formData.revenueModel) {
      alert('Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    try {
      const result = await analyzeIdeaAction(formData as IdeaFormData);
      // Store result in session/localStorage or pass via URL params
      sessionStorage.setItem('analysisResult', JSON.stringify(result));
      router.push('/results');
    } catch (error) {
      console.error('Analysis error:', error);
      alert('Analysis failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium">Problem Description *</label>
            <Textarea
              placeholder="Describe the problem your startup solves..."
              value={formData.problem || ''}
              onChange={(e) => updateFormData('problem', e.target.value)}
              rows={4}
            />
          </div>
        );
      case 1:
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium">Target Audience *</label>
            <Textarea
              placeholder="Who are your customers? Describe their demographics, needs, and pain points..."
              value={formData.targetAudience || ''}
              onChange={(e) => updateFormData('targetAudience', e.target.value)}
              rows={4}
            />
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium">Proposed Solution *</label>
            <Textarea
              placeholder="How does your product/service solve the problem?..."
              value={formData.solution || ''}
              onChange={(e) => updateFormData('solution', e.target.value)}
              rows={4}
            />
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium">Revenue Model *</label>
            <Textarea
              placeholder="How will you generate revenue? (subscription, ads, marketplace, etc.)..."
              value={formData.revenueModel || ''}
              onChange={(e) => updateFormData('revenueModel', e.target.value)}
              rows={4}
            />
          </div>
        );
      case 4:
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium">Target Geography</label>
              <Input
                placeholder="e.g., North America, Global, Local market..."
                value={formData.geography || ''}
                onChange={(e) => updateFormData('geography', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Founder Skills</label>
              <Textarea
                placeholder="What relevant experience do you and your team have?..."
                value={formData.founderSkills || ''}
                onChange={(e) => updateFormData('founderSkills', e.target.value)}
                rows={3}
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Analyze Your Startup Idea</CardTitle>
            <CardDescription>
              Step {currentStep + 1} of {steps.length}: {steps[currentStep].title}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <div className="flex justify-between mb-2">
                {steps.map((_, index) => (
                  <div
                    key={index}
                    className={`h-2 flex-1 mx-1 rounded ${
                      index <= currentStep ? 'bg-blue-500' : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>
            </div>

            {renderStepContent()}

            <div className="flex justify-between mt-6">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 0}
              >
                Previous
              </Button>

              {currentStep < steps.length - 1 ? (
                <Button onClick={nextStep}>Next</Button>
              ) : (
                <Button onClick={handleSubmit} disabled={isLoading}>
                  {isLoading ? 'Analyzing...' : 'Analyze Idea'}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}