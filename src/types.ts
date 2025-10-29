export type Screen = 'welcome' | 'quiz' | 'results' | 'chat' | 'tips' | 'settings';

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface AppSettings {
  darkMode: boolean;
  notifications: boolean;
  language: 'en' | 'tw';
  fontSize: 'small' | 'medium' | 'large';
}

export interface QuizQuestion {
  id?: string;  // For compatibility with old code
  question_id: string;
  question: string;
  options: string[];
  type?: 'single' | 'multiple' | 'rating';  // For compatibility with old code
  question_type: 'single' | 'multiple' | 'rating';
  category?: string;
  order?: number;
}

export interface QuizAnswer {
  question_id: string;
  answer: string | string[] | Record<string, number>;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export interface Tip {
  id: string;
  title: string;
  content: string;
  category: 'academic' | 'career' | 'mental-health';
  tags: string[];
}