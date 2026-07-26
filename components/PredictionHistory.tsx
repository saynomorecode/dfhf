'use client';

import { useState } from 'react';
import { Download, Trash2, ChevronDown } from 'lucide-react';

interface Prediction {
  text: string;
  sentiment: string;
  confidence: number;
  timestamp: string;
}

interface PredictionHistoryProps {
  predictions: Prediction[];
}

export default function PredictionHistory({ predictions }: PredictionHistoryProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const handleExportJSON = () => {
    const dataStr = JSON.stringify(predictions, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sentiment-predictions-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  const handleExportCSV = () => {
    const headers = ['Timestamp', 'Text', 'Sentiment', 'Confidence'];
    const rows = predictions.map(p => [
      new Date(p.timestamp).toLocaleString(),
      `"${p.text.replace(/"/g, '""')}"`,
      p.sentiment,
      (p.confidence * 100).toFixed(2),
    ]);
    
    const csv = [
      headers.join(','),
      ...rows.map(row => row.join(',')),
    ].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sentiment-predictions-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const handleClear = () => {
    if (confirm('Are you sure you want to delete all predictions? This action cannot be undone.')) {
      localStorage.removeItem('sentiment-predictions');
      window.location.reload();
    }
  };

  if (predictions.length === 0) {
    return (
      <div className="rounded-xl border-2 border-dashed border-border bg-card/50 p-12 text-center">
        <div className="mb-4 flex justify-center">
          <div className="rounded-full bg-primary/10 p-4">
            <svg className="h-8 w-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
        </div>
        <h3 className="text-lg font-semibold mb-2">No Predictions Yet</h3>
        <p className="text-muted-foreground">
          Your prediction history will appear here once you start analyzing reviews.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Prediction History</h2>
        <div className="flex gap-2">
          <button
            onClick={handleExportJSON}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-foreground hover:bg-secondary transition text-sm font-medium"
          >
            <Download className="h-4 w-4" />
            JSON
          </button>
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-foreground hover:bg-secondary transition text-sm font-medium"
          >
            <Download className="h-4 w-4" />
            CSV
          </button>
          <button
            onClick={handleClear}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-red-500/20 text-red-700 dark:text-red-400 hover:bg-red-500/10 transition text-sm font-medium"
          >
            <Trash2 className="h-4 w-4" />
            Clear
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {predictions.map((prediction, index) => (
          <div
            key={index}
            className="rounded-lg border border-border bg-card hover:border-primary/50 transition"
          >
            <button
              onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
              className="w-full flex items-start justify-between p-4 hover:bg-secondary/30 transition"
            >
              <div className="flex-1 text-left">
                <div className="flex items-center gap-3 mb-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    prediction.sentiment === 'positive'
                      ? 'bg-green-500/10 text-green-700 dark:text-green-400'
                      : 'bg-red-500/10 text-red-700 dark:text-red-400'
                  }`}>
                    {prediction.sentiment.toUpperCase()}
                  </span>
                  <span className="text-sm font-medium text-muted-foreground">
                    {(prediction.confidence * 100).toFixed(1)}% confidence
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {new Date(prediction.timestamp).toLocaleString()}
                </p>
              </div>
              <ChevronDown 
                className={`h-5 w-5 text-muted-foreground flex-shrink-0 transition ${
                  expandedIndex === index ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedIndex === index && (
              <div className="border-t border-border px-4 py-4 bg-secondary/20">
                <p className="text-sm text-foreground break-words">{prediction.text}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
