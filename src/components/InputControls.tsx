// src/components/InputControls.tsx

import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, MicOff, Sparkles } from 'lucide-react';
import { FAQ } from '../types';

interface InputControlsProps {
  onSendMessage: (message: string) => void;
  onVoiceInput: () => void;
  isListening: boolean;
  isVoiceEnabled: boolean;
  faqs: FAQ[];
  // CORRECTED: This now correctly expects a function that takes a string
  onFaqClick: (question: string) => void;
}

export const InputControls: React.FC<InputControlsProps> = ({
  onSendMessage,
  onVoiceInput,
  isListening,
  isVoiceEnabled,
  faqs,
  onFaqClick
}) => {
  const [input, setInput] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [showFaqs, setShowFaqs] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input.trim());
      setInput('');
      setShowFaqs(false);
    }
  };

  // This handler is simplified to pass the question string directly
  const handleFaqButtonClick = (question: string) => {
    onFaqClick(question);
    setShowFaqs(false);
  };

  const featuredFaqs = faqs.slice(0, 4);

  return (
    <div className="space-y-4">
      {showFaqs && (
        <div className="animate-slideUp">
          <div className="flex items-center space-x-2 mb-3">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-gray-600">Popular Questions</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {featuredFaqs.map((faq) => (
              <button
                key={faq.id}
                // CORRECTED: This now passes faq.question (a string) instead of the whole faq object
                onClick={() => handleFaqButtonClick(faq.question)}
                className="text-left p-3 bg-white border border-blue-100 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all duration-200 text-sm text-gray-700 hover:text-blue-800"
              >
                {faq.question}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* The rest of the file remains the same */}
      <form onSubmit={handleSubmit} className="relative">
        <div className={`flex items-center space-x-3 bg-white rounded-2xl border-2 transition-all duration-300 shadow-sm ${
          isFocused 
            ? 'border-blue-400 shadow-lg shadow-blue-200/50 transform scale-[1.02]' 
            : 'border-gray-200 hover:border-blue-300'
        }`}>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Ask me anything about IIIT Trichy..."
            className="flex-1 px-4 py-3 bg-transparent outline-none text-gray-800 placeholder-gray-500"
            disabled={isListening}
          />
          
          {isVoiceEnabled && (
            <button
              type="button"
              onClick={onVoiceInput}
              disabled={isListening}
              className={`p-2 rounded-full transition-all duration-200 ${
                isListening
                  ? 'bg-red-100 text-red-600 animate-pulse'
                  : 'text-gray-500 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>
          )}
          
          <button
            type="submit"
            disabled={!input.trim() || isListening}
            className="p-2 mr-2 rounded-full bg-gradient-to-r from-blue-600 to-teal-500 text-white hover:from-blue-700 hover:to-teal-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 active:scale-95"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        
        {isListening && (
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-3 py-1 rounded-full text-sm animate-bounce">
            Listening...
          </div>
        )}
      </form>
    </div>
  );
};