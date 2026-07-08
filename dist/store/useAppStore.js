import { create } from 'zustand';
import { persist } from 'zustand/middleware';
export const useAppStore = create()(persist((set) => ({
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
}), {
    name: 'typeflow-storage'
}));
