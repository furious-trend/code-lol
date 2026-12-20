// agent-notes: { ctx: "Practice exercise mini-quiz widget with token styling and accessible feedback", deps: ["lucide-react", "@/components/ui/Button"], state: "active", last: "sato@2026-12-20" }
'use client';

import React, { useState } from 'react';
import { HelpCircle, CheckCircle, AlertCircle, RotateCcw } from 'lucide-react';
import { buttonClasses } from '@/components/ui/Button';

interface QuizData {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation?: string;
}

interface PracticeExerciseProps {
  quiz: QuizData;
  onCorrect?: () => void;
  className?: string;
}

export function PracticeExercise({ quiz, onCorrect, className = '' }: PracticeExerciseProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedOption === null) return;

    const correct = selectedOption === quiz.correctAnswerIndex;
    setIsCorrect(correct);
    setSubmitted(true);

    if (correct) {
      onCorrect?.();
    }
  };

  const handleReset = () => {
    setSelectedOption(null);
    setSubmitted(false);
    setIsCorrect(false);
  };

  return (
    <div className={`my-8 rounded-card border border-line bg-surface p-5 shadow-card sm:p-6 ${className}`}>
      <div className="mb-4 flex items-center gap-2 text-label font-medium text-accent-strong">
        <HelpCircle size={16} aria-hidden="true" />
        <span>Test yourself with exercises</span>
      </div>

      <h4 className="mb-5 text-base font-semibold leading-snug text-foreground sm:text-lg">
        {quiz.question}
      </h4>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="space-y-2">
          {quiz.options.map((option, idx) => {
            const inputId = `exercise-opt-${idx}-${option.replace(/\s+/g, '-')}`;
            const isSelected = selectedOption === idx;

            return (
              <label
                key={option}
                htmlFor={inputId}
                className={`
                  flex min-h-11 cursor-pointer items-center gap-3 rounded-control border p-3.5 text-small transition-colors
                  ${
                    isSelected
                      ? 'border-accent-strong bg-accent-soft text-foreground'
                      : 'border-line bg-background text-foreground hover:border-line-strong hover:bg-surface-raised'
                  }
                `}
              >
                <input
                  type="radio"
                  id={inputId}
                  name="exercise-option"
                  value={idx}
                  checked={isSelected}
                  onChange={() => {
                    setSelectedOption(idx);
                    if (submitted) setSubmitted(false);
                  }}
                  className="focus-ring h-4 w-4 cursor-pointer accent-[var(--color-accent)]"
                />
                <span className="font-mono">{option}</span>
              </label>
            );
          })}
        </div>

        {/* Feedback Banner */}
        {submitted && (
          <div
            role="status"
            aria-live="polite"
            className={`mt-4 flex items-start gap-3 rounded-control border p-4 text-small ${
              isCorrect
                ? 'border-success/30 bg-success/10 text-success'
                : 'border-danger/40 bg-danger/10 text-danger'
            }`}
          >
            {isCorrect ? (
              <CheckCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            )}
            <div className="flex-1">
              <p className="font-semibold">{isCorrect ? 'Correct!' : 'Not quite! Try again.'}</p>
              {quiz.explanation && isCorrect && (
                <p className="mt-1 text-small text-foreground/90">{quiz.explanation}</p>
              )}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-3 pt-3">
          <button
            type="submit"
            disabled={selectedOption === null || (submitted && isCorrect)}
            className={buttonClasses({ variant: 'primary', size: 'sm' })}
          >
            Submit answer
          </button>

          {submitted && !isCorrect && (
            <button
              type="button"
              onClick={handleReset}
              className={buttonClasses({ variant: 'secondary', size: 'sm' })}
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>Retry</span>
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
