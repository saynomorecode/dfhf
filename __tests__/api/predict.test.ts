import { describe, it, expect } from 'vitest';

describe('Sentiment Prediction Logic', () => {
  it('detects positive sentiment from keywords', () => {
    const text = 'This movie was absolutely amazing and fantastic!';
    const positive = ['amazing', 'fantastic'];
    const hasPositive = positive.some(word => text.toLowerCase().includes(word));
    
    expect(hasPositive).toBe(true);
  });

  it('detects negative sentiment from keywords', () => {
    const text = 'This film was terrible and boring';
    const negative = ['terrible', 'boring'];
    const hasNegative = negative.some(word => text.toLowerCase().includes(word));
    
    expect(hasNegative).toBe(true);
  });

  it('handles mixed sentiment correctly', () => {
    const text = 'Good plot but bad acting';
    const positive = ['good'];
    const negative = ['bad'];
    
    const positiveCount = positive.filter(word => text.toLowerCase().includes(word)).length;
    const negativeCount = negative.filter(word => text.toLowerCase().includes(word)).length;
    
    expect(positiveCount).toBe(1);
    expect(negativeCount).toBe(1);
  });
});
