import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Header from '@/components/Header';

describe('Header', () => {
  it('renders navigation links', () => {
    render(<Header />);
    
    expect(screen.getByText(/SentimentAI/i)).toBeInTheDocument();
    expect(screen.getByText(/Analyzer/i)).toBeInTheDocument();
    expect(screen.getByText(/Analytics/i)).toBeInTheDocument();
  });

  it('has correct href attributes', () => {
    render(<Header />);
    
    const analyzerLink = screen.getByText(/Analyzer/i);
    const analyticsLink = screen.getByText(/Analytics/i);
    
    expect(analyzerLink.closest('a')).toHaveAttribute('href', '/analyzer');
    expect(analyticsLink.closest('a')).toHaveAttribute('href', '/analytics');
  });

  it('renders GitHub link', () => {
    render(<Header />);
    
    const githubLink = screen.getByText(/GitHub/i);
    expect(githubLink.closest('a')).toHaveAttribute(
      'href',
      expect.stringContaining('github.com')
    );
  });
});
