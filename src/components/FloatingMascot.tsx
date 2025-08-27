import React from 'react';
import { GraduationCap } from 'lucide-react';

interface FloatingMascotProps {
  isSpeaking: boolean;
}

export const FloatingMascot: React.FC<FloatingMascotProps> = ({ isSpeaking }) => {
  return (
    <div className="fixed bottom-8 right-8 z-10">
      <div
        className={`relative transition-all duration-300 ${
          isSpeaking ? 'animate-bounce' : 'animate-float'
        }`}
      >
        {/* Background Glow Aura */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute w-24 h-24 bg-gradient-to-r from-purple-500 via-blue-500 to-teal-500 rounded-full blur-2xl opacity-50 animate-spin-slow"></div>
          <div className="absolute w-20 h-20 bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 rounded-full blur-2xl opacity-40 animate-pulse"></div>
        </div>

        {/* Main Mascot Button */}
        <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group relative overflow-hidden">
          {/* Subtle Moving Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-700 to-purple-600 animate-gradient-x opacity-40"></div>

          <GraduationCap
            className={`w-8 h-8 text-white relative z-10 transition-all duration-200 ${
              isSpeaking ? 'scale-110' : 'group-hover:scale-110'
            }`}
          />
        </div>

        {/* Speaking Effects */}
        {isSpeaking && (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full animate-ping opacity-20"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full animate-pulse opacity-30"></div>
          </>
        )}

        {/* Tooltip */}
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          IIIT Trichy Assistant
        </div>
      </div>
    </div>
  );
};
