export interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  relatedQuestions?: FAQ[];
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  relatedQuestions?: FAQ[];
}

export interface FAQData {
  greetings: string[];
  faqs: FAQ[];
  fallbackResponses: string[];
}
