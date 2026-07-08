export type TypingMode = 'words' | 'code' | 'devops' | 'quotes' | 'custom';
export type Language = 'en' | 'ru';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface TypingConfig {
  mode: TypingMode;
  language: Language;
  wordCount: number;
  timeLimit?: number;
  category?: string;
  punctuation: boolean;
  numbers: boolean;
}

export interface CharState {
  char: string;
  status: 'pending' | 'correct' | 'incorrect' | 'current';
  timestamp?: number;
}

export interface TypingResult {
  wpm: number;
  rawWpm: number;
  accuracy: number;
  errors: number;
  correctChars: number;
  totalChars: number;
  timeElapsed: number;
  consistency: number;
  timestamp: number;
  mode: TypingMode;
  language: Language;
}

export interface KeyPressEvent {
  key: string;
  code: string;
  timestamp: number;
  correct: boolean;
}

export interface WordItem {
  word: string;
  category?: string;
  difficulty?: Difficulty;
}