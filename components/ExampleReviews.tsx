'use client';

const examples = [
  {
    title: 'Positive Example',
    text: 'This movie was absolutely fantastic! The cinematography was stunning, the acting was phenomenal, and the plot kept me engaged throughout. I highly recommend this to anyone who enjoys quality cinema. A true masterpiece!',
    sentiment: 'positive',
  },
  {
    title: 'Negative Example',
    text: 'I was disappointed by this film. The plot was confusing, the dialogue felt forced, and the pacing was terrible. The characters lacked depth and development. Overall, a waste of time and money.',
    sentiment: 'negative',
  },
];

interface ExampleReviewsProps {
  onSelectReview: (text: string) => void;
}

export default function ExampleReviews({ onSelectReview }: ExampleReviewsProps) {
  return (
    <div className="mt-12">
      <h3 className="text-lg font-semibold mb-4">Try These Examples</h3>
      <div className="space-y-3">
        {examples.map((example, index) => (
          <button
            key={index}
            onClick={() => onSelectReview(example.text)}
            className="w-full text-left p-4 rounded-lg border border-border bg-card hover:border-primary/50 hover:shadow-md transition group"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-medium mb-1 group-hover:text-primary transition">
                  {example.title}
                </h4>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {example.text}
                </p>
              </div>
              <span className={`ml-3 px-2 py-1 rounded text-xs font-semibold flex-shrink-0 ${
                example.sentiment === 'positive' 
                  ? 'bg-green-500/10 text-green-700 dark:text-green-400' 
                  : 'bg-red-500/10 text-red-700 dark:text-red-400'
              }`}>
                {example.sentiment}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
