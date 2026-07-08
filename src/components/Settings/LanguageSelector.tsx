import React from 'react';
import clsx from 'clsx';
import type { Language } from '@/types/typing';
import styles from './LanguageSelector.module.css';

interface LanguageSelectorProps {
  language: Language;
  onChange: (language: Language) => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ 
  language, 
  onChange 
}) => {
  return (
    <div className={styles.container}>
      <button
        className={clsx(styles.button, language === 'en' && styles.active)}
        onClick={() => onChange('en')}
      >
        EN
      </button>
      <button
        className={clsx(styles.button, language === 'ru' && styles.active)}
        onClick={() => onChange('ru')}
      >
        RU
      </button>
    </div>
  );
};