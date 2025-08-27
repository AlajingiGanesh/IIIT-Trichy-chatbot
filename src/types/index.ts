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