import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TypingMode, Language, TypingResult } from '@/types/typing';
import type { CodeLanguage } from '@/dictionaries/code-snippets';

interface AppState {
  mode: TypingMode;
  language: Language;
  category: string;
  codeLanguage: CodeLanguage;
  keyboardLayout: string;
  history: TypingResult[];
  bestWpm: number;
  
  setMode: (mode: TypingMode) => void;
  setLanguage: (language: Language) => void;
  setCategory: (category: string) => void;
  setCodeLanguage: (lang: CodeLanguage) => void;
  setKeyboardLayout: (layout: string) => void;
  addResult: (result: TypingResult) => void;
  clearHistory: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      mode: 'words',
      language: 'en',
      category: 'common',
      codeLanguage: 'javascript',
      keyboardLayout: 'corne',
      history: [],
      bestWpm: 0,

      setMode: (mode) => set({ mode }),
      setLanguage: (language) => set({ language, category: 'common' }),
      setCategory: (category) => set({ category }),
      setCodeLanguage: (codeLanguage) => set({ codeLanguage }),
      setKeyboardLayout: (keyboardLayout) => set({ keyboardLayout }),
      
      addResult: (result) => set((state) => ({
        history: [...state.history, result].slice(-100),
        bestWpm: Math.max(state.bestWpm, result.wpm)
      })),

      clearHistory: () => set({ history: [], bestWpm: 0 })
    }),
    {
      name: 'typeflow-storage'
    }
  )
);