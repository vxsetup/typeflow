import React from 'react';
import clsx from 'clsx';
import type { TypingMode } from '@/types/typing';
import styles from './ModeSelector.module.css';

interface ModeSelectorProps {
  mode: TypingMode;
  onChange: (mode: TypingMode) => void;
}

const MODES: { value: TypingMode; label: string }[] = [
  { value: 'words', label: 'Слова' },
  { value: 'code', label: 'Код' },
  { value: 'devops', label: 'DevOps' },
  { value: 'quotes', label: 'Цитаты' },
];

export const ModeSelector: React.FC<ModeSelectorProps> = ({ mode, onChange }) => {
  return (
    <div className={styles.container}>
      {MODES.map(({ value, label }) => (
        <button
          key={value}
          className={clsx(styles.button, mode === value && styles.active)}
          onClick={() => onChange(value)}
        >
          {label}
        </button>
      ))}
    </div>
  );
};