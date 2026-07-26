import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import SentimentForm from '@/components/SentimentForm';

// Mock fetch
global.fetch = vi.fn();

describe('SentimentForm', () => {
  const mockOnPrediction = vi.fn();
  const mockSetIsLoading = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders textarea and button', () => {
    render(
      <SentimentForm
        onPrediction={mockOnPrediction}
        isLoading={false}
        setIsLoading={mockSetIsLoading}
      />
    );

    expect(screen.getByPlaceholderText(/Paste or type a movie review/i)).toBeInTheDocument();
    expect(screen.getByText(/Analyze Sentiment/i)).toBeInTheDocument();
  });

  it('shows error for empty input', async () => {
    render(
      <SentimentForm
        onPrediction={mockOnPrediction}
        isLoading={false}
        setIsLoading={mockSetIsLoading}
      />
    );

    const button = screen.getByText(/Analyze Sentiment/i);
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(/Please enter a review/i)).toBeInTheDocument();
    });
  });

  it('disables button when loading', () => {
    render(
      <SentimentForm
        onPrediction={mockOnPrediction}
        isLoading={true}
        setIsLoading={mockSetIsLoading}
      />
    );

    const button = screen.getByText(/Analyzing/i);
    expect(button).toBeDisabled();
  });

  it('limits character count', () => {
    render(
      <SentimentForm
        onPrediction={mockOnPrediction}
        isLoading={false}
        setIsLoading={mockSetIsLoading}
      />
    );

    const textarea = screen.getByPlaceholderText(/Paste or type a movie review/i) as HTMLTextAreaElement;
    
    fireEvent.change(textarea, {
      target: { value: 'a'.repeat(10000) },
    });

    expect(textarea.value.length).toBeLessThanOrEqual(5000);
  });
});
