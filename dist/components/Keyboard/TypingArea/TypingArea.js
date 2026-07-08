import React, { useEffect, useRef, useCallback } from 'react';
import clsx from 'clsx';
import { useTypingEngine } from '@/hooks/useTypingEngine';
import styles from './TypingArea.module.css';
export const TypingArea = ({ text, mode, language, onComplete, onKeyPress }) => {
    const containerRef = useRef(null);
    const { chars, currentIndex, isFinished, handleKeyPress, handleBackspace, getCurrentStats, progress } = useTypingEngine({ text, mode, language, onComplete });
    const stats = getCurrentStats();
    const handleKeyDown = useCallback((e) => {
        if (isFinished)
            return;
        if (e.key === 'Backspace') {
            e.preventDefault();
            handleBackspace();
            return;
        }
        if (e.key.length === 1) {
            e.preventDefault();
            handleKeyPress(e.key);
            onKeyPress?.(e.key);
        }
    }, [handleKeyPress, handleBackspace, isFinished, onKeyPress]);
    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);
    useEffect(() => {
        // Автоскролл к текущему символу
        const currentCharEl = containerRef.current?.querySelector(`[data-index="${currentIndex}"]`);
        currentCharEl?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }, [currentIndex]);
    return (<div className={styles.wrapper}>
      <div className={styles.liveStats}>
        <div className={styles.statItem}>
          <span className={styles.statValue}>{stats.wpm}</span>
          <span className={styles.statLabel}>WPM</span>
        </div>
        <div className={styles.statDivider}/>
        <div className={styles.statItem}>
          <span className={styles.statValue}>{stats.accuracy}%</span>
          <span className={styles.statLabel}>ACC</span>
        </div>
      </div>

      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${progress}%` }}/>
      </div>

      <div ref={containerRef} className={styles.textContainer}>
        {chars.map((charState, index) => (<span key={index} data-index={index} className={clsx(styles.char, styles[charState.status], index === currentIndex && styles.current)}>
            {charState.char === ' ' ? '\u00A0' : charState.char}
          </span>))}
      </div>

      {isFinished && (<div className={styles.completedOverlay}>
          <span className={styles.completedText}>Завершено!</span>
        </div>)}
    </div>);
};
