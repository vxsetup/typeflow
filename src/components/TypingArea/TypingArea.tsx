import React, {
  useEffect, useRef, useCallback, useState, useMemo,
} from 'react';
import { useTypingEngine } from '@/hooks/useTypingEngine';
import { generateWords }   from '@/utils/textGenerator';
import type { TypingMode, Language, TypingResult } from '@/types/typing';
import type { TestConfig } from '@/App';
import styles from './TypingArea.module.css';

interface TypingAreaProps {
  initialText: string;
  mode:        TypingMode;
  language:    Language;
  testConfig:  TestConfig;
  onComplete:  (r: TypingResult, h: { time: number; wpm: number }[]) => void;
  onKeyPress?: (key: string, correct: boolean) => void;
  onRestart:   () => void;
}

const APPEND_WORDS  = 150;
const LINE_HEIGHT   = 44; // px — должна совпадать с line-height в CSS (2.75rem ≈ 44px)
const VISIBLE_LINES = 3;

/* Разбиваем chars на слова (группы символов между пробелами) */
interface WordGroup {
  chars:      { char: string; status: string; index: number }[];
  startIndex: number;
}

function buildWords(chars: { char: string; status: string }[]): WordGroup[] {
  const words: WordGroup[] = [];
  let current: WordGroup | null = null;

  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    if (c.char === ' ') {
      if (current) { words.push(current); current = null; }
      // Пробел как отдельная группа (чтобы cursor работал на нём)
      words.push({ chars: [{ ...c, index: i }], startIndex: i });
    } else {
      if (!current) current = { chars: [], startIndex: i };
      current.chars.push({ ...c, index: i });
    }
  }
  if (current) words.push(current);
  return words;
}

export const TypingArea: React.FC<TypingAreaProps> = ({
  initialText,
  mode,
  language,
  testConfig,
  onComplete,
  onKeyPress,
  onRestart,
}) => {
  const outerRef  = useRef<HTMLDivElement>(null); // контейнер-маска (overflow:hidden)
  const innerRef  = useRef<HTMLDivElement>(null); // двигаем этот div вверх
  const cursorRef = useRef<HTMLSpanElement>(null);

  const [hasStarted, setHasStarted] = useState(false);
  const [timeLeft, setTimeLeft]     = useState<number | null>(testConfig.timeLimit);
  const [scrollOffset, setScrollOffset] = useState(0); // сколько px сдвинуть вверх

  const hasStartedRef   = useRef(false);
  const timerRef        = useRef<ReturnType<typeof setInterval> | null>(null);
  const prevLineRef     = useRef(0); // предыдущая строка курсора
  const timeLimit       = testConfig.testMode === 'time' ? testConfig.timeLimit : null;

  /* ── nearEnd handler — нужен appendChars из движка, добавим через ref ── */
  const appendCharsRef = useRef<((s: string) => void) | null>(null);

  const handleNearEnd = useCallback(() => {
    if (testConfig.testMode !== 'time') return;
    const extra = generateWords(
      { mode, language, category: testConfig.category,
        includePunctuation: testConfig.punctuation,
        includeNumbers:     testConfig.numbers },
      APPEND_WORDS,
    );
    appendCharsRef.current?.(extra);
  }, [testConfig, mode, language]);

  const {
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
  } = useTypingEngine({
    initialText,
    mode,
    language,
    onComplete,
    onNearEnd: handleNearEnd,
  });

  // Обновляем ref после первого рендера
  useEffect(() => { appendCharsRef.current = appendChars; }, [appendChars]);

  /* ── Таймер ── */
  const startTimer = useCallback(() => {
    if (!timeLimit || hasStartedRef.current) return;
    hasStartedRef.current = true;
    setHasStarted(true);

    let rem = timeLimit;
    setTimeLeft(rem);

    timerRef.current = setInterval(() => {
      rem -= 1;
      setTimeLeft(rem);
      if (rem <= 0) {
        clearInterval(timerRef.current!);
        timerRef.current = null;
        forceComplete(timeLimit);
      }
    }, 1000);
  }, [timeLimit, forceComplete]);

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  /* ── Keyboard ── */
  const onKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Tab')    { e.preventDefault(); onRestart(); return; }
    if (e.key === 'Escape') { e.preventDefault(); onRestart(); return; }
    if (isFinished) return;
    if (e.key === 'Backspace') { e.preventDefault(); handleBackspace(); return; }

    if (e.key.length === 1) {
      e.preventDefault();
      if (timeLimit && !hasStartedRef.current) startTimer();
      if (!timeLimit) setHasStarted(true);

      const expected = chars[currentIndex]?.char ?? '';
      onKeyPress?.(e.key, e.key === expected);
      handleKeyPress(e.key);
    }
  }, [isFinished, chars, currentIndex, timeLimit,
      handleKeyPress, handleBackspace, startTimer, onRestart, onKeyPress]);

  useEffect(() => {
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onKeyDown]);

  /* ── Автоскролл: двигаем innerRef.style.top ── */
  useEffect(() => {
    const curEl = cursorRef.current;
    const inner = innerRef.current;
    const outer = outerRef.current;
    if (!curEl || !inner || !outer) return;

    // Позиция курсора относительно inner
    const innerRect = inner.getBoundingClientRect();
    const curRect   = curEl.getBoundingClientRect();
    const relTop    = curRect.top - innerRect.top;

    // Строка (0-based)
    const curLine = Math.round(relTop / LINE_HEIGHT);

    if (curLine > prevLineRef.current) {
      // Курсор перешёл на следующую строку
      if (curLine >= VISIBLE_LINES - 1) {
        // Сдвигаем на одну строку вверх
        setScrollOffset(prev => prev + LINE_HEIGHT);
      }
    }
    prevLineRef.current = curLine;
  }, [currentIndex]);

  /* ── Строим слова для рендера ── */
  const words = useMemo(() => buildWords(
    chars.map(c => ({ char: c.char, status: c.status }))
  ), [chars]);

  /* ── UI ── */
  const stats      = getCurrentStats();
  const timerRatio = timeLimit && timeLeft !== null ? timeLeft / timeLimit : 1;
  const timerColor = timerRatio > 0.5 ? 'var(--accent)'
    : timerRatio > 0.25 ? 'var(--warning)'
    : 'var(--error)';
  const progressPct = timeLimit
    ? ((timeLimit - (timeLeft ?? timeLimit)) / timeLimit) * 100
    : progress;

  return (
    <div className={styles.wrap}>

      {/* Live stats */}
      <div className={`${styles.liveBar}${hasStarted ? ` ${styles.visible}` : ''}`}>
        <div className={styles.stat}>
          <span className={styles.statVal}>{stats.wpm}</span>
          <span className={styles.statLbl}>wpm</span>
        </div>
        {timeLimit !== null
          ? (
            <div className={styles.stat}>
              <span className={styles.statVal} style={{ color: timerColor }}>
                {timeLeft ?? timeLimit}
              </span>
              <span className={styles.statLbl}>сек</span>
            </div>
          ) : (
            <div className={styles.stat}>
              <span className={styles.statVal}>{stats.accuracy}%</span>
              <span className={styles.statLbl}>acc</span>
            </div>
          )
        }
      </div>

      {/* Progress */}
      <div className={styles.progressTrack}>
        <div className={styles.progressBar} style={{ width: `${progressPct}%` }} />
      </div>

      {/* Текст — маска */}
      <div ref={outerRef} className={styles.words}>
        {/* Внутренний div сдвигается вверх на scrollOffset */}
        <div
          ref={innerRef}
          className={styles.wordsInner}
          style={{ top: `-${scrollOffset}px` }}
        >
          {words.map((word, wi) => {
            const isSpace = word.chars.length === 1 && word.chars[0].char === ' ';

            if (isSpace) {
              const c = word.chars[0];
              const isCur = c.index === currentIndex;
              return (
                <span
                  key={wi}
                  ref={isCur ? cursorRef : undefined}
                  className={
                    styles.char
                    + (c.status === 'correct'   ? ` ${styles.ok}`  : '')
                    + (c.status === 'incorrect' ? ` ${styles.err}` : '')
                    + (isCur                    ? ` ${styles.cur}` : '')
                  }
                  style={{ width: '0.55em', display: 'inline-block' }}
                >
                  {'\u00A0'}
                </span>
              );
            }

            return (
              <span key={wi} className={styles.word}>
                {word.chars.map(c => {
                  const isCur = c.index === currentIndex;
                  return (
                    <span
                      key={c.index}
                      ref={isCur ? cursorRef : undefined}
                      className={
                        styles.char
                        + (c.status === 'correct'   ? ` ${styles.ok}`  : '')
                        + (c.status === 'incorrect' ? ` ${styles.err}` : '')
                        + (isCur                    ? ` ${styles.cur}` : '')
                      }
                    >
                      {c.char}
                    </span>
                  );
                })}
              </span>
            );
          })}
        </div>
      </div>

    </div>
  );
};