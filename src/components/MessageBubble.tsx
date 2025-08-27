// src/components/MessageBubble.tsx

import React, { useState, useEffect } from 'react';
import { Volume2 } from 'lucide-react';
import { Message } from '../types';
import { RelatedQuestions } from './RelatedQuestions';

interface MessageBubbleProps {
  message: Message;
  onSpeak?: (text: string) => void;
  isSpeaking: boolean;
  animationDelay: number;
  onFaqClick: (question: string) => void;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ 
  message, 
  onSpeak,
  isSpeaking,
  animationDelay,
  onFaqClick
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), animationDelay * 1000);
    return () => clearTimeout(timer);
  }, [animationDelay]);

  const isBot = message.sender === 'bot';

  const formatText = (text: string) => {
    // CORRECTED: Check if text is a string before splitting. If not, show an error message.
    if (typeof text !== 'string') {
      console.error("Invalid message content: expected a string but got", typeof text);
      return <span>[Error: Invalid message content]</span>;
    }

    return text.split('\n').map((line, index) => (
      <span key={index}>
        {line}
        {index < text.split('\n').length - 1 && <br />}
      </span>
    ));
  };

  return (
    <div 
      className={`flex ${isBot ? 'justify-start' : 'justify-end'} transform transition-all duration-500 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <div className={`max-w-xs md:max-w-md lg:max-w-lg xl:max-w-xl group ${isBot ? 'mr-auto' : 'ml-auto'}`}>
        <div 
          className={`px-4 py-3 rounded-2xl shadow-sm transition-all duration-300 ${
            isBot 
              ? 'bg-[var(--surface-secondary)] border border-[var(--border-color)] text-[var(--text-primary)] hover:shadow-md'
              : 'bg-gradient-to-r from-blue-600 to-teal-500 text-white hover:shadow-lg'
          } ${isBot ? 'rounded-tl-sm' : 'rounded-tr-sm'}`}
        >
          <div className="text-sm leading-relaxed whitespace-pre-line">
            {/* This will now safely handle non-string text */}
            {formatText(message.text)}
          </div>
          
          {isBot && onSpeak && typeof message.text === 'string' && (
            <button
              onClick={() => onSpeak(message.text)}
              className="mt-2 flex items-center space-x-1 text-xs text-blue-600 hover:text-blue-800 transition-colors opacity-0 group-hover:opacity-100"
              disabled={isSpeaking}
            >
              <Volume2 className={`w-3 h-3 ${isSpeaking ? 'animate-pulse' : ''}`} />
              <span>Listen</span>
            </button>
          )}

          {isBot && message.relatedQuestions && (
            <RelatedQuestions
              questions={message.relatedQuestions}
              onQuestionClick={onFaqClick}
            />
          )}
        </div>
        
        <div className={`text-xs text-[var(--text-secondary)] mt-1 ${isBot ? 'text-left' : 'text-right'}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};