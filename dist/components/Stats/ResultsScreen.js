import React from 'react';
import styles from './ResultsScreen.module.css';
export const ResultsScreen = ({ result, onRestart, onNewTest }) => {
    return (<div className={styles.container}>
      <div className={styles.dotPattern}/>
      
      <h2 className={styles.title}>Результаты теста</h2>

      <div className={styles.mainStats}>
        <div className={styles.bigStat}>
          <span className={styles.bigValue}>{result.wpm}</span>
          <span className={styles.bigLabel}>WPM</span>
        </div>
        <div className={styles.bigStat}>
          <span className={styles.bigValue}>{result.accuracy}%</span>
          <span className={styles.bigLabel}>Точность</span>
        </div>
      </div>

      <div className={styles.detailStats}>
        <StatRow label="Raw WPM" value={result.rawWpm}/>
        <StatRow label="Consistency" value={`${result.consistency}%`}/>
        <StatRow label="Ошибки" value={result.errors}/>
        <StatRow label="Символов" value={result.totalChars}/>
        <StatRow label="Время" value={`${result.timeElapsed.toFixed(1)}с`}/>
      </div>

      <div className={styles.actions}>
        <button className={styles.buttonPrimary} onClick={onRestart}>
          Повторить
        </button>
        <button className={styles.buttonSecondary} onClick={onNewTest}>
          Новый тест
        </button>
      </div>
    </div>);
};
const StatRow = ({ label, value }) => (<div className={styles.statRow}>
    <span className={styles.statRowLabel}>{label}</span>
    <span className={styles.statRowValue}>{value}</span>
  </div>);
