export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    if (!text || typeof text !== 'string') {
      return Response.json(
        { error: 'Invalid input: text is required' },
        { status: 400 }
      );
    }

    const trimmedText = text.trim();

    if (trimmedText.length === 0) {
      return Response.json(
        { error: 'Review cannot be empty' },
        { status: 400 }
      );
    }

    // Try to call the Python backend first
    try {
      const backendUrl = process.env.BACKEND_URL || 'http://localhost:8000';
      const response = await fetch(`${backendUrl}/api/v1/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: trimmedText }),
        signal: AbortSignal.timeout(10000),
      });

      if (response.ok) {
        const data = await response.json();
        return Response.json(data);
      }
    } catch (err) {
      console.log('[API] Backend unavailable, using fallback model');
    }

    // Fallback: Use a simple sentiment analysis based on keywords
    const prediction = predictSentiment(trimmedText);
    return Response.json(prediction);
  } catch (error) {
    console.error('[API] Prediction error:', error);
    return Response.json(
      { error: 'Failed to process prediction' },
      { status: 500 }
    );
  }
}

function predictSentiment(text: string) {
  const lowerText = text.toLowerCase();

  // Positive keywords
  const positiveKeywords = [
    'amazing', 'excellent', 'fantastic', 'wonderful', 'great', 'good', 'love', 'loved',
    'perfect', 'brilliant', 'outstanding', 'superb', 'beautiful', 'awesome', 'incredible',
    'fantastic', 'masterpiece', 'delightful', 'phenomenal', 'excellent', 'top-notch',
    'stellar', 'magnificent', 'marvelous', 'extraordinary', 'splendid', 'terrific',
    'enjoyable', 'entertaining', 'fun', 'like', 'liked', 'best', 'great', 'recommend',
  ];

  // Negative keywords
  const negativeKeywords = [
    'terrible', 'awful', 'horrible', 'bad', 'worst', 'hate', 'hated', 'disappointing',
    'disappointed', 'dislike', 'poor', 'waste', 'boring', 'stupid', 'dumb', 'pathetic',
    'terrible', 'awful', 'horrible', 'disgusting', 'unwatchable', 'unbearable', 'cringe',
    'crappy', 'rubbish', 'garbage', 'trashy', 'mediocre', 'forgettable', 'tedious',
    'sucks', 'sucked', 'painful', 'tedious', 'slow', 'confusing',
  ];

  // Count keywords
  let positiveCount = 0;
  let negativeCount = 0;

  positiveKeywords.forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    const matches = lowerText.match(regex);
    positiveCount += matches ? matches.length : 0;
  });

  negativeKeywords.forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    const matches = lowerText.match(regex);
    negativeCount += matches ? matches.length : 0;
  });

  // Determine sentiment based on keyword counts
  let sentiment: 'positive' | 'negative';
  let confidence: number;

  if (positiveCount > negativeCount) {
    sentiment = 'positive';
    confidence = Math.min(0.95, 0.6 + (positiveCount / (text.length / 100)) * 0.35);
  } else if (negativeCount > positiveCount) {
    sentiment = 'negative';
    confidence = Math.min(0.95, 0.6 + (negativeCount / (text.length / 100)) * 0.35);
  } else {
    // Default to neutral which we'll treat as positive for simplicity
    sentiment = 'positive';
    confidence = 0.55;
  }

  return {
    sentiment,
    confidence: Math.round(confidence * 1000) / 1000,
    model: 'fallback',
  };
}
