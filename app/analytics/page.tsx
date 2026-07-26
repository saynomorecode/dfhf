'use client';

import { useEffect, useState } from 'react';
import AnalyticsOverview from '@/components/AnalyticsOverview';
import PredictionHistory from '@/components/PredictionHistory';

interface Prediction {
  text: string;
  sentiment: string;
  confidence: number;
  timestamp: string;
}

export default function AnalyticsPage() {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadPredictions = () => {
      try {
        const stored = localStorage.getItem('sentiment-predictions');
        if (stored) {
          setPredictions(JSON.parse(stored));
        }
      } catch (error) {
        console.error('Failed to load predictions:', error);
      }
      setIsLoading(false);
    };

    loadPredictions();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/5">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-balance text-foreground mb-3">
            Analytics Dashboard
          </h1>
          <p className="text-lg text-muted-foreground">
            Track your sentiment analysis predictions and view detailed statistics.
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : (
          <>
            <AnalyticsOverview predictions={predictions} />
            <PredictionHistory predictions={predictions} />
          </>
        )}
      </div>
    </div>
  );
}
