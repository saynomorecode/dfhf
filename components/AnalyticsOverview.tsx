'use client';

import { TrendingUp } from 'lucide-react';

interface Prediction {
  text: string;
  sentiment: string;
  confidence: number;
  timestamp: string;
}

interface AnalyticsOverviewProps {
  predictions: Prediction[];
}

export default function AnalyticsOverview({ predictions }: AnalyticsOverviewProps) {
  const total = predictions.length;
  const positive = predictions.filter(p => p.sentiment === 'positive').length;
  const negative = predictions.filter(p => p.sentiment === 'negative').length;
  const avgConfidence = total > 0 
    ? (predictions.reduce((sum, p) => sum + p.confidence, 0) / total * 100).toFixed(1)
    : 0;

  const positivePercentage = total > 0 ? ((positive / total) * 100).toFixed(1) : 0;

  const stats = [
    {
      label: 'Total Predictions',
      value: total.toString(),
      icon: '📊',
    },
    {
      label: 'Positive Reviews',
      value: positive.toString(),
      subtext: `${positivePercentage}%`,
      color: 'text-green-500',
    },
    {
      label: 'Negative Reviews',
      value: negative.toString(),
      color: 'text-red-500',
    },
    {
      label: 'Avg Confidence',
      value: `${avgConfidence}%`,
      icon: <TrendingUp className="h-5 w-5 text-primary" />,
    },
  ];

  return (
    <div className="grid md:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => (
        <div 
          key={index}
          className="rounded-xl border border-border bg-card p-6 hover:border-primary/50 transition"
        >
          <div className="flex items-start justify-between mb-3">
            <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
            {typeof stat.icon === 'string' ? (
              <span className="text-2xl">{stat.icon}</span>
            ) : (
              stat.icon
            )}
          </div>
          <div className="flex items-baseline gap-2">
            <span className={`text-3xl font-bold ${stat.color || ''}`}>
              {stat.value}
            </span>
            {stat.subtext && (
              <span className="text-sm text-muted-foreground">{stat.subtext}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
