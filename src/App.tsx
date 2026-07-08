import React, { useState, useCallback, useMemo, useRef } from 'react';
import { TypingArea }     from './components/TypingArea/TypingArea';
import { ResultsScreen }  from './components/Stats/ResultsScreen';
import { KeyboardPanel }  from './components/Keyboard/KeyboardPanel';
import { Toolbar }        from './components/Toolbar/Toolbar';
import { Logo }           from './components/Logo/Logo';
import { useAppStore }    from './store/useAppStore';
import { generateText }   from './utils/textGenerator';
import type { TypingResult } from './types/typing';
import type { TestMode }     from './types/ui';
import './styles/globals.css';
import styles from './App.module.css';

export interface TestConfig {
  testMode:    TestMode;
  timeLimit:   number | null;
  wordCount:   number;
  punctuation: boolean;
  numbers:     boolean;
  category:    string;
}

export const App: React.FC = () => {
  const {
    mode, language, setMode, setLanguage, addResult,
  } = useAppStore();

  const [testKey, setTestKey]             = useState(0);
  const [currentResult, setCurrentResult] = useState<TypingResult | null>(null);
  const [activeKey, setActiveKey]         = useState<string | null>(null);
  const [keyHistory, setKeyHistory]       = useState<{ key: string; correct: boolean }[]>([]);
  const [wpmHistory, setWpmHistory]       = useState<{ time: number; wpm: number }[]>([]);
  const [isTyping, setIsTyping]           = useState(false);

  const [testConfig, setTestConfig] = useState<TestConfig>({
    testMode: 'time', timeLimit: 60,
    wordCount: 50, punctuation: false,
    numbers: false, category: 'common',
  });

  const initialText = useMemo(() => generateText({
    mode, language,
    category:           testConfig.category,
    wordCount:          testConfig.testMode === 'time' ? 250 : testConfig.wordCount,
    includePunctuation: testConfig.punctuation,
    includeNumbers:     testConfig.numbers,
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [testKey]);

  const newTest = useCallback(() => {
    setCurrentResult(null);
    setWpmHistory([]);
    setIsTyping(false);
    setTestKey(k => k + 1);
  }, []);

  const handleComplete = useCallback((
    result: TypingResult,
    history: { time: number; wpm: number }[],
  ) => {
    setCurrentResult(result);
    setWpmHistory(history);
    setIsTyping(false);
    addResult(result);
  }, [addResult]);

  const handleKeyPress = useCallback((key: string, correct: boolean) => {
    if (!isTyping) setIsTyping(true);
    const k = key.toLowerCase();
    setActiveKey(k);
    setTimeout(() => setActiveKey(null), 100);
    setKeyHistory(prev => [...prev.slice(-2000), { key: k, correct }]);
  }, [isTyping]);

  return (
    <div className={styles.root}>

      <header className={styles.header}>
        <Logo />
        <span className={styles.tagline}>nothing typing experience</span>
      </header>

      <div className={`${styles.toolbar}${isTyping ? ` ${styles.fade}` : ''}`}>
        <Toolbar
          mode={mode}
          language={language}
          testConfig={testConfig}
          onModeChange={m => { setMode(m); newTest(); }}
          onLanguageChange={l => { setLanguage(l); newTest(); }}
          onConfigChange={cfg => { setTestConfig(cfg); newTest(); }}
        />
      </div>

      <main className={styles.main}>
        {currentResult ? (
          <ResultsScreen
            result={currentResult}
            wpmHistory={wpmHistory}
            onRestart={newTest}
            onNewTest={newTest}
          />
        ) : (
          <TypingArea
            key={`ta-${testKey}`}
            initialText={initialText}
            mode={mode}
            language={language}
            testConfig={testConfig}
            onComplete={handleComplete}
            onKeyPress={handleKeyPress}
            onRestart={newTest}
          />
        )}
      </main>

      {/* Клавиатурная панель */}
      {!currentResult && (
        <KeyboardPanel
          activeKey={activeKey}
          keyPressHistory={keyHistory}
          isTyping={isTyping}
        />
      )}

      {!currentResult && (
        <footer className={`${styles.footer}${isTyping ? ` ${styles.fade}` : ''}`}>
          <span className={styles.hint}><Kbd>tab</Kbd> перезапуск</span>
          <span className={styles.hint}><Kbd>esc</Kbd> сброс</span>
        </footer>
      )}

    </div>
  );
};

const Kbd: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <kbd className={styles.kbd}>{children}</kbd>
);