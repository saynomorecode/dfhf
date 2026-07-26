import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-r from-primary/10 via-background to-accent/10">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-balance mb-6">
            Ready to Analyze Reviews?
          </h2>
          <p className="text-lg text-muted-foreground text-balance mb-8">
            Start using our AI-powered sentiment analyzer to understand movie reviews like never before.
          </p>
          <Link 
            href="/analyzer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition"
          >
            Get Started Now <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
