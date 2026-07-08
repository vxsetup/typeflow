import React from 'react';
import clsx from 'clsx';
import styles from './TimeModeSelector.module.css';

export type TestMode = 'time' | 'words';

interface TimeModeConfig {
  testMode: TestMode;
  timeLimit: number | null;
  wordCount: number;
}

interface TimeModeSelectorProps {
  config: TimeModeConfig;
  onChange: (config: TimeModeConfig) => void;
}

const TIME_OPTIONS = [15, 30, 60, 120];
const WORD_OPTIONS = [10, 25, 50, 100];

export const TimeModeSelector: React.FC<TimeModeSelectorProps> = ({
  config,
  onChange
}) => {
  return (
    <div className={styles.container}>
      {/* Переключатель время / слова */}
      <div className={styles.modeSwitch}>
        <button
          className={clsx(styles.switchBtn, config.testMode === 'time' && styles.active)}
          onClick={() => onChange({ ...config, testMode: 'time', timeLimit: 30 })}
        >
          ⏱ Время
        </button>
        <button
          className={clsx(styles.switchBtn, config.testMode === 'words' && styles.active)}
          onClick={() => onChange({ ...config, testMode: 'words', timeLimit: null })}
        >
          📝 Слова
        </button>
      </div>

      <div className={styles.divider} />

      {/* Опции времени или слов */}
      {config.testMode === 'time' ? (
        <div className={styles.options}>
          {TIME_OPTIONS.map(t => (
            <button
              key={t}
              className={clsx(
                styles.optionBtn,
                config.timeLimit === t && styles.optionActive
              )}
              onClick={() => onChange({ ...config, timeLimit: t })}
            >
              {t}с
            </button>
          ))}
        </div>
      ) : (
        <div className={styles.options}>
          {WORD_OPTIONS.map(w => (
            <button
              key={w}
              className={clsx(
                styles.optionBtn,
                config.wordCount === w && styles.optionActive
              )}
              onClick={() => onChange({ ...config, wordCount: w })}
            >
              {w}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};