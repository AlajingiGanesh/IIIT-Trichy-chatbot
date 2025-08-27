import React from 'react';

export const TypingIndicator: React.FC = () => {
  return (
    <div className="flex justify-start animate-slideUp">
      <div className="max-w-xs mr-auto">
        <div className="bg-white border border-blue-100 px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm">
          <div className="flex space-x-2">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
            <span className="text-sm text-gray-500 ml-2">IIIT Assistant is typing...</span>
          </div>
        </div>
      </div>
    </div>
  );
};