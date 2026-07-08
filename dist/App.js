import React, { useState, useCallback, useMemo } from 'react';
import { Header } from './components/Header/Header';
import { TypingArea } from './components/TypingArea/TypingArea';
import { ResultsScreen } from './components/Stats/ResultsScreen';
import { HeatmapView } from './components/Stats/HeatmapView';
import { ModeSelector } from './components/Settings/ModeSelector';
import { LanguageSelector } from './components/Settings/LanguageSelector';
import { CategorySelector } from './components/Settings/CategorySelector';
import { SplitKeyboard } from './components/Keyboard/SplitKeyboard';
import { VialStatus } from './components/Keyboard/VialConfig/VialStatus';
import { useAppStore } from './store/useAppStore';
import { useVialConnection } from './hooks/useVialConnection';
import { generateText } from './utils/textGenerator';
import { KEYBOARD_LAYOUTS, LAYOUT_LIST } from './components/Keyboard/layouts';
import './styles/globals.css';
import styles from './App.module.css';
export const App = () => {
    const { mode, language, category, keyboardLayout, setMode, setLanguage, setCategory, setKeyboardLayout, addResult } = useAppStore();
    const [testKey, setTestKey] = useState(0);
    const [currentResult, setCurrentResult] = useState(null);
    const [activeKey, setActiveKey] = useState(null);
    const [keyHistory, setKeyHistory] = useState([]);
    const [showHeatmap, setShowHeatmap] = useState(false);
    const { device } = useVialConnection();
    const text = useMemo(() => {
        return generateText({
            mode,
            language,
            category,
            wordCount: 40
        });
    }, [mode, language, category, testKey]);
    const handleComplete = useCallback((result) => {
        setCurrentResult(result);
        addResult(result);
    }, [addResult]);
    const handleKeyPress = useCallback((key) => {
        setActiveKey(key);
        setTimeout(() => setActiveKey(null), 100);
        setKeyHistory(prev => [...prev, { key, correct: true }].slice(-500));
    }, []);
    const handleRestart = useCallback(() => {
        setCurrentResult(null);
        setTestKey(k => k + 1);
    }, []);
    const handleNewTest = useCallback(() => {
        setCurrentResult(null);
        setTestKey(k => k + 1);
    }, []);
    const layout = KEYBOARD_LAYOUTS[keyboardLayout];
    return (<div className={styles.app}>
      <Header />

      <main className={styles.main}>
        <div className={styles.toolbar}>
          <ModeSelector mode={mode} onChange={setMode}/>
          <LanguageSelector language={language} onChange={setLanguage}/>
          <VialStatus />
        </div>

        {mode !== 'code' && mode !== 'quotes' && (<CategorySelector language={language} category={category} onChange={setCategory}/>)}

        <div className={styles.content}>
          {currentResult ? (<ResultsScreen result={currentResult} onRestart={handleRestart} onNewTest={handleNewTest}/>) : (<TypingArea key={testKey} text={text} mode={mode} language={language} onComplete={handleComplete} onKeyPress={handleKeyPress}/>)}
        </div>

        <div className={styles.keyboardSection}>
          <div className={styles.keyboardControls}>
            <select className={styles.layoutSelect} value={keyboardLayout} onChange={(e) => setKeyboardLayout(e.target.value)}>
              {LAYOUT_LIST.map(l => (<option key={l.id} value={l.id}>{l.name}</option>))}
            </select>
            
            <button className={styles.heatmapToggle} onClick={() => setShowHeatmap(!showHeatmap)}>
              {showHeatmap ? 'Клавиатура' : 'Heatmap'}
            </button>
          </div>

          {showHeatmap ? (<HeatmapView layoutId={keyboardLayout} keyPressHistory={keyHistory}/>) : (layout && (<SplitKeyboard layout={layout} activeKey={activeKey} pressedKeys={new Set()}/>))}
        </div>
      </main>
    </div>);
};
