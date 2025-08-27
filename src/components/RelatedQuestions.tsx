// src/components/RelatedQuestions.tsx
import React from 'react';
import { ChevronRight } from 'lucide-react';
import { FAQ } from '../types';

interface RelatedQuestionsProps {
  questions: FAQ[];
  onQuestionClick: (question: string) => void;
}

export const RelatedQuestions: React.FC<RelatedQuestionsProps> = ({ questions, onQuestionClick }) => {
  if (!questions || questions.length === 0) {
    return null;
  }

  return (
    <div className="mt-4 pt-3 border-t border-blue-200/50">
      <h4 className="text-xs font-semibold mb-2 text-gray-600">Related Questions:</h4>
      <div className="space-y-2">
        {questions.map((faq) => (
          <button
            key={faq.id}
            onClick={() => onQuestionClick(faq.question)}
            className="w-full text-left flex items-center justify-between text-xs p-2 rounded-md bg-blue-50/50 hover:bg-blue-100/70 text-blue-800 transition-all"
          >
            <span>{faq.question}</span>
            <ChevronRight className="w-3 h-3 flex-shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
};