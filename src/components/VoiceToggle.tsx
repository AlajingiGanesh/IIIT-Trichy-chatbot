import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface VoiceToggleProps {
  isVoiceEnabled: boolean;
  onToggle: () => void;
  isSpeaking: boolean;
}

export const VoiceToggle: React.FC<VoiceToggleProps> = ({ isVoiceEnabled, onToggle, isSpeaking }) => {
  return (
    <button
      onClick={onToggle}
      className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
        isVoiceEnabled
          ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
      }`}
    >
      {isVoiceEnabled ? (
        <Volume2 className={`w-4 h-4 ${isSpeaking ? 'animate-pulse' : ''}`} />
      ) : (
        <VolumeX className="w-4 h-4" />
      )}
      <span className="text-sm font-medium">
        {isVoiceEnabled ? 'Voice On' : 'Voice Off'}
      </span>
    </button>
  );
};