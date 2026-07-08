import React from 'react';
import type { TypingMode, Language } from '@/types/typing';
import type { TestConfig } from '@/App';
import styles from './Toolbar.module.css';

interface ToolbarProps {
  mode: TypingMode;
  language: Language;
  testConfig: TestConfig;
  onModeChange: (m: TypingMode) => void;
  onLanguageChange: (l: Language) => void;
  onConfigChange: (cfg: TestConfig) => void;
}

const TIME_OPTIONS  = [15, 30, 60, 120];
const WORD_OPTIONS  = [10, 25, 50, 100];

const MODES: { value: TypingMode; label: string }[] = [
  { value: 'words',  label: 'слова'  },
  { value: 'code',   label: 'код'    },
  { value: 'devops', label: 'devops' },
  { value: 'quotes', label: 'цитаты' },
];

const CATEGORIES: Record<string, Record<Language, string>> = {
  common:      { en: 'common',      ru: 'общие'    },
  programming: { en: 'programming', ru: 'код'       },
  docker:      { en: 'docker',      ru: 'docker'   },
  kubernetes:  { en: 'kubernetes',  ru: 'k8s'      },
  devops:      { en: 'devops',      ru: 'devops'   },
};

export const Toolbar: React.FC<ToolbarProps> = ({
  mode, language, testConfig,
  onModeChange, onLanguageChange, onConfigChange,
}) => {
  const cfg = testConfig;

  const set = (partial: Partial<TestConfig>) =>
    onConfigChange({ ...cfg, ...partial });

  const availCats = Object.keys(CATEGORIES).filter(cat => {
    if (language === 'ru' && (cat === 'docker' || cat === 'kubernetes')) return false;
    return true;
  });

  const showCats = mode === 'words' || mode === 'devops';

  return (
    <div className={styles.toolbar}>
      {/* Строка 1 */}
      <div className={styles.row}>

        {/* Пунктуация / цифры */}
        <Pill active={cfg.punctuation} onClick={() => set({ punctuation: !cfg.punctuation })}>
          @ пунктуация
        </Pill>
        <Pill active={cfg.numbers} onClick={() => set({ numbers: !cfg.numbers })}>
          # цифры
        </Pill>

        <Sep />

        {/* Режим теста */}
        {MODES.map(m => (
          <Pill key={m.value} active={mode === m.value} onClick={() => onModeChange(m.value)}>
            {m.label}
          </Pill>
        ))}

        <Sep />

        {/* Время / слова */}
        <Pill
          active={cfg.testMode === 'time'}
          onClick={() => set({ testMode: 'time', timeLimit: cfg.timeLimit ?? 60 })}
        >
          ⏱ время
        </Pill>
        <Pill
          active={cfg.testMode === 'words'}
          onClick={() => set({ testMode: 'words', timeLimit: null })}
        >
          A слова
        </Pill>

        <Sep />

        {/* Числа */}
        {cfg.testMode === 'time'
          ? TIME_OPTIONS.map(t => (
              <Num
                key={t}
                active={cfg.timeLimit === t}
                onClick={() => set({ testMode: 'time', timeLimit: t })}
              >
                {t}
              </Num>
            ))
          : WORD_OPTIONS.map(w => (
              <Num
                key={w}
                active={cfg.wordCount === w}
                onClick={() => set({ testMode: 'words', wordCount: w, timeLimit: null })}
              >
                {w}
              </Num>
            ))
        }

        <Sep />

        {/* Язык */}
        <Pill active={language === 'en'} onClick={() => onLanguageChange('en')}>en</Pill>
        <Pill active={language === 'ru'} onClick={() => onLanguageChange('ru')}>ru</Pill>
      </div>

      {/* Строка 2 — категории */}
      {showCats && (
        <div className={styles.row}>
          {availCats.map(cat => (
            <Pill
              key={cat}
              active={cfg.category === cat}
              onClick={() => set({ category: cat })}
              small
            >
              {CATEGORIES[cat]?.[language] ?? cat}
            </Pill>
          ))}
        </div>
      )}
    </div>
  );
};

/* Маленькие вспомогательные компоненты */
const Pill: React.FC<{
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  small?: boolean;
}> = ({ active, onClick, children, small }) => (
  <button
    className={`${styles.pill} ${active ? styles.pillOn : ''} ${small ? styles.pillSm : ''}`}
    onClick={onClick}
  >
    {children}
  </button>
);

const Num: React.FC<{
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}> = ({ active, onClick, children }) => (
  <button
    className={`${styles.num} ${active ? styles.numOn : ''}`}
    onClick={onClick}
  >
    {children}
  </button>
);

const Sep: React.FC = () => <div className={styles.sep} />;