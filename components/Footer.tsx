import Link from 'next/link';
import { Brain } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-8 md:mb-12">
          <div>
            <div className="flex items-center gap-2 font-bold text-lg text-primary mb-4">
              <Brain className="h-5 w-5" />
              <span>SentimentAI</span>
            </div>
            <p className="text-sm text-muted-foreground">
              AI-powered sentiment analysis for IMDB movie reviews.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/analyzer" className="text-sm text-muted-foreground hover:text-foreground transition">
                  Analyzer
                </Link>
              </li>
              <li>
                <Link href="/analytics" className="text-sm text-muted-foreground hover:text-foreground transition">
                  Analytics
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a 
                  href="https://github.com/saynomorecode/dfhf" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a 
                  href="https://github.com/saynomorecode/dfhf#readme" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition"
                >
                  Documentation
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">About</h4>
            <p className="text-sm text-muted-foreground">
              Built with Next.js, React, and Python FastAPI. Open source and free to use.
            </p>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} SentimentAI. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground mt-4 md:mt-0">
            Made by <a href="https://github.com/saynomorecode" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition">Say No More Code</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
