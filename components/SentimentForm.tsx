'use client';

import { useState, useRef } from 'react';
import { Send, AlertCircle } from 'lucide-react';
import ApiStatus from './ApiStatus';

interface SentimentFormProps {
  onPrediction: (prediction: any) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

export default function SentimentForm({ onPrediction, isLoading, setIsLoading }: SentimentFormProps) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!text.trim()) {
      setError('Please enter a review to analyze');
      return;
    }

    if (text.trim().length < 10) {
      setError('Review must be at least 10 characters long');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: text.trim() }),
      });

      if (!response.ok) {
        throw new Error('Failed to get prediction');
      }

      const data = await response.json();

      const prediction = {
        text: text.trim(),
        sentiment: data.sentiment,
        confidence: data.confidence,
        timestamp: new Date().toISOString(),
      };

      onPrediction(prediction);

      // Save to localStorage
      try {
        const stored = localStorage.getItem('sentiment-predictions');
        const predictions = stored ? JSON.parse(stored) : [];
        predictions.unshift(prediction);
        // Keep only last 500 predictions
        if (predictions.length > 500) {
          predictions.pop();
        }
        localStorage.setItem('sentiment-predictions', JSON.stringify(predictions));
      } catch (err) {
        console.error('Failed to save prediction:', err);
      }
    } catch (err) {
      setError('Failed to get prediction. Make sure the backend server is running.');
      console.error('Prediction error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const charCount = text.length;
  const maxChars = 5000;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <div className="flex justify-between items-center mb-2">
          <label htmlFor="review" className="block text-sm font-medium">
            Movie Review
          </label>
          <span className="text-xs text-muted-foreground">
            {charCount}/{maxChars}
          </span>
        </div>
        <textarea
          ref={textareaRef}
          id="review"
          value={text}
          onChange={(e) => {
            if (e.target.value.length <= maxChars) {
              setText(e.target.value);
            }
          }}
          placeholder="Paste or type a movie review here..."
          className="w-full h-64 p-4 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          disabled={isLoading}
        />
      </div>

      {error && (
        <div className="flex gap-3 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-700 dark:text-red-400">
          <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      <div className="space-y-3">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current" />
              Analyzing...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Analyze Sentiment
            </>
          )}
        </button>
      </div>

      <ApiStatus />
    </form>
  );
}
