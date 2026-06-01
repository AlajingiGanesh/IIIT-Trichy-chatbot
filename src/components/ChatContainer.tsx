// src/components/ChatContainer.tsx

import React, { useState, useEffect, useRef } from 'react';
import { Sun, Moon } from 'lucide-react';
import { MessageList } from './MessageList';
import { InputControls } from './InputControls';
import { VoiceToggle } from './VoiceToggle';
import { FloatingMascot } from './FloatingMascot';
import faqDataJson from '../data/faqData.json';
import { FAQ, Message, FAQData } from '../types';
import logo from "../logo.jpeg";

const faqData = faqDataJson as FAQData;

export const ChatContainer: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [theme, setTheme] = useState('light');
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const randomGreeting =
      faqData.greetings[Math.floor(Math.random() * faqData.greetings.length)];
    setMessages([
      {
        id: Date.now(),
        text: randomGreeting,
        sender: 'bot',
        timestamp: new Date(),
      },
    ]);
  }, []);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const findBestMatch = (
    query: string
  ): { bestMatch: FAQ | null; related: FAQ[] } => {
    const normalizedQuery = query
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length > 2);
    let bestMatch: FAQ | null = null;
    let highestScore = 0;

    faqData.faqs.forEach((faq) => {
      const questionKeywords = faq.question.toLowerCase();
      let score = 0;
      normalizedQuery.forEach((word) => {
        if (questionKeywords.includes(word)) {
          score++;
        }
      });
      if (score > highestScore) {
        highestScore = score;
        bestMatch = faq;
      }
    });

    let related: FAQ[] = [];
    if (bestMatch) {
      related = faqData.faqs
        .filter((faq) => {
          if (faq.id === bestMatch!.id) return false;
          const questionKeywords = faq.question.toLowerCase();
          return normalizedQuery.some((word) =>
            questionKeywords.includes(word)
          );
        })
        .slice(0, 3);
    }

    return { bestMatch, related };
  };

const handleSendMessage = async (text: string) => {
  const userMessage: Message = {
    id: Date.now(),
    text,
    sender: "user",
    timestamp: new Date(),
  };

  setMessages((prev) => [...prev, userMessage]);
  setIsTyping(true);

  // fake typing delay
  await new Promise((resolve) => setTimeout(resolve, 800));
  setIsTyping(false);

  let responseText = "";

  // 🔎 Exact match
  const exactMatch = faqData.faqs.find(
    (f) => f.question.toLowerCase() === text.toLowerCase()
  );

  if (exactMatch) {
    responseText = exactMatch.answer;
  } else {
    // 🔎 Partial match
    const partialMatch = faqData.faqs.find((f) =>
      text.toLowerCase().includes(f.question.toLowerCase()) ||
      f.question.toLowerCase().includes(text.toLowerCase())
    );

    if (partialMatch) {
      responseText = partialMatch.answer;
    } else {
      // 🤷‍♂️ fallback
      const fallback =
        faqData.fallbackResponses[
          Math.floor(Math.random() * faqData.fallbackResponses.length)
        ];
      responseText = fallback;
    }
  }

  const botMessage: Message = {
    id: Date.now() + 1,
    text: responseText,
    sender: "bot",
    timestamp: new Date(),
  };

  setMessages((prev) => [...prev, botMessage]);

  if (isVoiceEnabled) {
    speakText(responseText);
  }
};


  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      setIsSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      utterance.volume = 0.8;

      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      speechSynthesis.speak(utterance);
    }
  };

  const handleVoiceInput = () => {
    if (
      !('webkitSpeechRecognition' in window) &&
      !('SpeechRecognition' in window)
    ) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    setIsListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      handleSendMessage(transcript);
    };
    recognition.onerror = () => {
      setIsListening(false);
    };
    recognition.onend = () => {
      setIsListening(false);
    };
    recognition.start();
  };

  const handleFaqClick = (question: string) => {
    handleSendMessage(question);
  };

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center p-2 sm:p-4 bg-transparent backdrop-blur-md">
      <div
        className="relative w-full max-w-5xl h-[95vh] sm:h-[90vh] p-1 rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-teal-500"
        style={{
          backgroundSize: '400% 400%',
          animation: 'animated-border 10s ease infinite',
        }}
      >
        <div className="flex flex-col h-full w-full bg-[var(--surface-secondary)] rounded-xl overflow-hidden shadow-2xl">
          {/* Header */}
          <div className="bg-[var(--surface-primary)] backdrop-blur-sm border-b border-[var(--border-color)] px-4 sm:px-6 py-3 sm:py-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center space-x-3 sm:space-x-4">
                {/* ✅ Use public/logo.jpeg */}
                <img
                  src={logo}
                  alt="College Logo"
                  className="w-12 h-12 sm:w-16 sm:h-16 object-contain rounded-md"
                />
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-tight">
                    Indian Institute of Information Technology Trichy
                  </h1>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                    Virtual Assistant
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-4">
                <VoiceToggle
                  isVoiceEnabled={isVoiceEnabled}
                  onToggle={() => setIsVoiceEnabled(!isVoiceEnabled)}
                  isSpeaking={isSpeaking}
                />
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-full hover:bg-black/10 transition-colors"
                >
                  {theme === 'light' ? (
                    <Moon className="w-5 h-5 text-[var(--text-secondary)]" />
                  ) : (
                    <Sun className="w-5 h-5 text-[var(--text-secondary)]" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 overflow-hidden relative bg-gradient-to-br from-[hsl(var(--background-start))] to-[hsl(var(--background-end))]">
            <div
              ref={chatContainerRef}
              className="h-full overflow-y-auto px-3 sm:px-4 py-4 sm:py-6"
            >
              <MessageList
                messages={messages}
                isTyping={isTyping}
                onSpeakMessage={isVoiceEnabled ? speakText : undefined}
                isSpeaking={isSpeaking}
                onFaqClick={handleFaqClick}
              />
            </div>
          </div>

          {/* Input Controls */}
          <div className="bg-[var(--surface-primary)] backdrop-blur-sm border-t border-[var(--border-color)] px-3 sm:px-4 py-3 sm:py-4">
            <InputControls
              onSendMessage={handleSendMessage}
              onVoiceInput={handleVoiceInput}
              isListening={isListening}
              isVoiceEnabled={isVoiceEnabled}
              faqs={faqData.faqs}
              onFaqClick={handleFaqClick}
            />
          </div>
        </div>
      </div>

      {/* Floating Mascot */}
      <FloatingMascot isSpeaking={isSpeaking} />
    </div>
  );
};
