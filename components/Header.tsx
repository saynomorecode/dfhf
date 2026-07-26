'use client';

import Link from 'next/link';
import { Brain, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex items-center justify-between px-4 py-4 md:py-5">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
          <Brain className="h-6 w-6" />
          <span className="hidden sm:inline">SentimentAI</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/analyzer" className="text-foreground/80 hover:text-foreground transition">
            Analyzer
          </Link>
          <Link href="/analytics" className="text-foreground/80 hover:text-foreground transition">
            Analytics
          </Link>
          <a 
            href="https://github.com/saynomorecode/dfhf" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-foreground/80 hover:text-foreground transition"
          >
            GitHub
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-secondary rounded-lg transition"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-card">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <Link 
              href="/analyzer" 
              className="text-foreground/80 hover:text-foreground transition py-2"
              onClick={() => setIsOpen(false)}
            >
              Analyzer
            </Link>
            <Link 
              href="/analytics" 
              className="text-foreground/80 hover:text-foreground transition py-2"
              onClick={() => setIsOpen(false)}
            >
              Analytics
            </Link>
            <a 
              href="https://github.com/saynomorecode/dfhf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-foreground/80 hover:text-foreground transition py-2"
              onClick={() => setIsOpen(false)}
            >
              GitHub
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
