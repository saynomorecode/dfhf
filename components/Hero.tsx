import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5 py-20 md:py-32 lg:py-40">
      {/* Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Sentiment Analysis</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-balance mb-6 leading-tight">
            Understand Movie Reviews with{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              AI Intelligence
            </span>
          </h1>

          <p className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
            Instantly analyze the sentiment of any IMDB movie review. Our advanced machine learning model predicts whether reviews are positive or negative with high accuracy.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link 
              href="/analyzer"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition"
            >
              Start Analyzing <ArrowRight className="h-5 w-5" />
            </Link>
            <Link 
              href="/analytics"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg border border-border text-foreground font-semibold hover:bg-secondary transition"
            >
              View Analytics
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8">
            <div>
              <div className="text-2xl md:text-3xl font-bold text-primary">99%</div>
              <p className="text-sm text-muted-foreground">Accuracy</p>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-primary">100K+</div>
              <p className="text-sm text-muted-foreground">Reviews Analyzed</p>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-primary">Real-time</div>
              <p className="text-sm text-muted-foreground">Results</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
