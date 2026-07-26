'use client';

import { CheckCircle, XCircle } from 'lucide-react';

interface Prediction {
  text: string;
  sentiment: string;
  confidence: number;
  timestamp: string;
}

interface PredictionResultProps {
  prediction: Prediction;
}

export default function PredictionResult({ prediction }: PredictionResultProps) {
  const isPositive = prediction.sentiment === 'positive';
  const icon = isPositive ? CheckCircle : XCircle;
  const IconComponent = icon;
  const color = isPositive ? 'text-green-500' : 'text-red-500';
  const bgColor = isPositive ? 'bg-green-500/10' : 'bg-red-500/10';
  const borderColor = isPositive ? 'border-green-500/20' : 'border-red-500/20';

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  return (
    <div className="rounded-2xl border-2 border-primary/20 bg-card p-8">
      <div className="flex items-start gap-4 mb-6">
        <div className={`${bgColor} rounded-full p-4`}>
          <IconComponent className={`h-8 w-8 ${color}`} />
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-1">
            {isPositive ? 'Positive' : 'Negative'}
          </h2>
          <p className="text-muted-foreground">Sentiment detected</p>
        </div>
      </div>

      <div className="mb-6 space-y-4">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">Confidence</span>
            <span className="text-sm font-bold">{(prediction.confidence * 100).toFixed(1)}%</span>
          </div>
          <div className="h-2 rounded-full bg-secondary overflow-hidden">
            <div 
              className={`h-full ${isPositive ? 'bg-green-500' : 'bg-red-500'}`}
              style={{ width: `${prediction.confidence * 100}%` }}
            />
          </div>
        </div>

        <div className="pt-4">
          <p className="text-xs font-medium text-muted-foreground mb-2">Analyzed at</p>
          <p className="text-sm text-foreground">{formatDate(prediction.timestamp)}</p>
        </div>
      </div>

      <div className="rounded-lg bg-secondary/30 p-4">
        <p className="text-xs font-medium text-muted-foreground mb-2">Review Text</p>
        <p className="text-sm line-clamp-6 text-foreground break-words">
          {prediction.text}
        </p>
      </div>
    </div>
  );
}
