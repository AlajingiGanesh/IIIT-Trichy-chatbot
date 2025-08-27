// src/components/MessageList.tsx

import React from 'react';
import { MessageBubble } from './MessageBubble';
import { TypingIndicator } from './TypingIndicator';
import { Message } from '../types';

interface MessageListProps {
  messages: Message[];
  isTyping: boolean;
  onSpeakMessage?: (text: string) => void;
  isSpeaking: boolean;
  onFaqClick: (question: string) => void;
}

export const MessageList: React.FC<MessageListProps> = ({ 
  messages, 
  isTyping, 
  onSpeakMessage,
  isSpeaking,
  onFaqClick
}) => {
  return (
    <div className="space-y-4">
      {messages.map((message, index) => (
        <MessageBubble 
          key={message.id} 
          message={message}
          onSpeak={onSpeakMessage}
          isSpeaking={isSpeaking}
          animationDelay={index * 0.1}
          onFaqClick={onFaqClick}
        />
      ))}
      {isTyping && <TypingIndicator />}
    </div>
  );
};