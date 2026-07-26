'use client';

import SentimentForm from '@/components/SentimentForm';
import PredictionResult from '@/components/PredictionResult';
import ExampleReviews from '@/components/ExampleReviews';
import { useState } from 'react';

interface Prediction {
  text: string;
  sentiment: string;
  confidence: number;
  timestamp: string;
}

export default function AnalyzerPage() {
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/5">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          {/* Left Column - Form */}
          <div>
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-balance text-foreground mb-3">
                Analyze a Review
              </h1>
              <p className="text-lg text-muted-foreground">
                Paste or type any movie review to predict its sentiment using our AI model.
              </p>
            </div>
            <SentimentForm 
              onPrediction={setPrediction} 
              isLoading={isLoading}
              setIsLoading={setIsLoading}
            />
            <ExampleReviews onSelectReview={(text) => {
              // This will be handled by the form component
              const form = document.querySelector('textarea');
              if (form) {
                form.value = text;
              }
            }} />
          </div>

          {/* Right Column - Result */}
          <div>
            {prediction ? (
              <PredictionResult prediction={prediction} />
            ) : (
              <div className="flex h-full items-center justify-center rounded-2xl border-2 border-dashed border-border bg-card/50 p-8 text-center">
                <div>
                  <div className="mb-4 flex justify-center">
                    <div className="rounded-full bg-primary/10 p-4">
                      <svg className="h-8 w-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">No Prediction Yet</h3>
                  <p className="text-sm text-muted-foreground">
                    Enter a movie review to see the sentiment analysis results here.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
