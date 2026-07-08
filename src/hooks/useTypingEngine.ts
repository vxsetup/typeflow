import { useState, useCallback, useRef, useEffect } from 'react';
import type { CharState, TypingResult, TypingMode, Language } from '@/types/typing';

interface UseTypingEngineProps {
  initialText: string;
  mode: TypingMode;
  language: Language;
  onComplete?: (result: TypingResult, wpmHistory: { time: number; wpm: number }[]) => void;
  onNearEnd?: () => void;
}

export const useTypingEngine = ({
  initialText,
  mode,
  language,
  onComplete,
  onNearEnd,
}: UseTypingEngineProps) => {
  const [chars, setChars] = useState<CharState[]>(() =>
    initialText.split('').map(c => ({ char: c, status: 'pending' as const }))
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [startTime, setStartTime]       = useState<number | null>(null);
  const [isFinished, setIsFinished]     = useState(false);
  const [wpmHistory, setWpmHistory]     = useState<{ time: number; wpm: number }[]>([]);

  // Все мутабельные данные — в refs
  const charsRef          = useRef<CharState[]>(chars);
  const currentIndexRef   = useRef(0);
  const startTimeRef      = useRef<number | null>(null);
  const errorCountRef     = useRef(0);
  const nearEndFiredRef   = useRef(false);
  const isFinishedRef     = useRef(false);
  const wpmHistoryRef     = useRef<{ time: number; wpm: number }[]>([]);
  const onNearEndRef      = useRef(onNearEnd);
  const onCompleteRef     = useRef(onComplete);

  // Обновляем refs колбэков без ре-рендера
  useEffect(() => { onNearEndRef.current  = onNearEnd; },  [onNearEnd]);
  useEffect(() => { onCompleteRef.current = onComplete; }, [onComplete]);

  /* ── Сброс (только при смене initialText через key prop) ── */
  const reset = useCallback((text: string) => {
    const initial = text.split('').map(c => ({ char: c, status: 'pending' as const }));
    charsRef.current        = initial;
    currentIndexRef.current = 0;
    startTimeRef.current    = null;
    errorCountRef.current   = 0;
    nearEndFiredRef.current = false;
    isFinishedRef.current   = false;
    wpmHistoryRef.current   = [];

    setChars(initial);
    setCurrentIndex(0);
    setStartTime(null);
    setIsFinished(false);
    setWpmHistory([]);
  }, []);

  /* ── Добавить слова в конец БЕЗ сброса ── */
  const appendChars = useCallback((extraText: string) => {
    // Пробел + новые символы
    const toAdd: CharState[] = (' ' + extraText)
      .split('')
      .map(c => ({ char: c, status: 'pending' as const }));

    const updated = [...charsRef.current, ...toAdd];
    charsRef.current = updated;
    nearEndFiredRef.current = false;

    // Обновляем state — React увидит новый массив
    setChars(updated);
  }, []);

  /* ── buildResult ── */
  const buildResult = useCallback((elapsed?: number): TypingResult => {
    const idx     = currentIndexRef.current;
    const start   = startTimeRef.current;
    const time    = elapsed ?? (start ? (Date.now() - start) / 1000 : 0);
    const correct = charsRef.current.filter(c => c.status === 'correct').length;
    const mins    = time / 60;
    return {
      wpm:          mins > 0 ? Math.round((correct / 5) / mins) : 0,
      rawWpm:       mins > 0 ? Math.round((idx / 5) / mins) : 0,
      accuracy:     idx > 0  ? Math.round((correct / idx) * 100) : 100,
      errors:       errorCountRef.current,
      correctChars: correct,
      totalChars:   idx,
      timeElapsed:  time,
      consistency:  90,
      timestamp:    Date.now(),
      mode,
      language,
    };
  }, [mode, language]);

  /* ── forceComplete (вызов из таймера) ── */
  const forceComplete = useCallback((elapsed: number) => {
    if (isFinishedRef.current) return;
    isFinishedRef.current = true;
    setIsFinished(true);
    const result = buildResult(elapsed);
    onCompleteRef.current?.(result, wpmHistoryRef.current);
  }, [buildResult]);

  /* ── handleKeyPress ── */
  const handleKeyPress = useCallback((key: string) => {
    if (isFinishedRef.current) return;

    const idx    = currentIndexRef.current;
    const chars  = charsRef.current;
    if (idx >= chars.length) return;

    const now    = Date.now();
    const start  = startTimeRef.current ?? now;
    if (!startTimeRef.current) {
      startTimeRef.current = now;
      setStartTime(now);
    }

    const expected  = chars[idx].char;
    const isCorrect = key === expected;
    if (!isCorrect) errorCountRef.current++;

    const newChars = chars.slice();
    newChars[idx]  = { char: expected, status: isCorrect ? 'correct' : 'incorrect', timestamp: now };

    const newIndex = idx + 1;
    charsRef.current        = newChars;
    currentIndexRef.current = newIndex;

    setChars(newChars);
    setCurrentIndex(newIndex);

    // WPM история
    if (newIndex % 10 === 0) {
      const elapsed = (now - start) / 1000 / 60;
      const correct = newChars.filter(c => c.status === 'correct').length;
      const wpm     = elapsed > 0 ? Math.round((correct / 5) / elapsed) : 0;
      const entry   = { time: newIndex, wpm };
      wpmHistoryRef.current = [...wpmHistoryRef.current, entry];
      setWpmHistory(wpmHistoryRef.current);
    }

    // Осталось мало — запрашиваем ещё
    const charsLeft = newChars.length - newIndex;
    if (charsLeft < 150 && !nearEndFiredRef.current) {
      nearEndFiredRef.current = true;
      // Вызываем через setTimeout чтобы не блокировать текущий рендер
      setTimeout(() => onNearEndRef.current?.(), 0);
    }

    // Конец текста (режим без таймера)
    if (newIndex >= newChars.length && !isFinishedRef.current) {
      isFinishedRef.current = true;
      setIsFinished(true);
      const result = buildResult();
      setTimeout(() => onCompleteRef.current?.(result, wpmHistoryRef.current), 0);
    }
  }, [buildResult]);

  /* ── handleBackspace ── */
  const handleBackspace = useCallback(() => {
    if (isFinishedRef.current) return;
    const idx = currentIndexRef.current;
    if (idx === 0) return;

    const newIndex = idx - 1;
    const newChars = charsRef.current.slice();
    newChars[newIndex] = { char: newChars[newIndex].char, status: 'pending' };

    charsRef.current        = newChars;
    currentIndexRef.current = newIndex;

    setChars(newChars);
    setCurrentIndex(newIndex);
  }, []);

  /* ── getCurrentStats ── */
  const getCurrentStats = useCallback(() => {
    const idx   = currentIndexRef.current;
    const start = startTimeRef.current;
    if (!start || idx === 0) return { wpm: 0, accuracy: 100 };
    const elapsed = (Date.now() - start) / 1000 / 60;
    const correct = charsRef.current.filter(c => c.status === 'correct').length;
    return {
      wpm:      elapsed > 0 ? Math.round((correct / 5) / elapsed) : 0,
      accuracy: idx > 0     ? Math.round((correct / idx) * 100)   : 100,
    };
  }, []);

  const progress = chars.length > 0 ? (currentIndex / chars.length) * 100 : 0;

  return {
    chars,
    currentIndex,
    isFinished,
    wpmHistory,
    progress,
    handleKeyPress,
    handleBackspace,
    forceComplete,
    getCurrentStats,
    appendChars,
    reset,
  };
};