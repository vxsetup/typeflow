import React, { useMemo } from 'react';
import { SplitKeyboard } from '../Keyboard/SplitKeyboard';
import { KEYBOARD_LAYOUTS } from '../Keyboard/layouts';
import type { HeatmapData } from '@/types/keyboard';
import styles from './HeatmapView.module.css';

interface HeatmapViewProps {
  layoutId: string;
  keyPressHistory: { key: string; correct: boolean }[];
}

export const HeatmapView: React.FC<HeatmapViewProps> = ({
  layoutId,
  keyPressHistory
}) => {
  const heatmapData = useMemo(() => {
    const data: Record<string, number> = {};
    
    keyPressHistory.forEach(({ key }) => {
      const normalizedKey = key.toLowerCase();
      data[normalizedKey] = (data[normalizedKey] || 0) + 1;
    });

    return data;
  }, [keyPressHistory]);

  const errorHeatmap = useMemo(() => {
    const data: Record<string, number> = {};
    
    keyPressHistory.forEach(({ key, correct }) => {
      if (!correct) {
        const normalizedKey = key.toLowerCase();
        data[normalizedKey] = (data[normalizedKey] || 0) + 1;
      }
    });

    return data;
  }, [keyPressHistory]);

  const layout = KEYBOARD_LAYOUTS[layoutId];

  const totalPresses = keyPressHistory.length;
  const totalErrors = keyPressHistory.filter(k => !k.correct).length;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>Тепловая карта пальцев</h3>
        <div className={styles.summary}>
          <span>{totalPresses} нажатий</span>
          <span className={styles.errorCount}>{totalErrors} ошибок</span>
        </div>
      </div>

      {layout && (
        <SplitKeyboard
          layout={layout}
          activeKey={null}
          pressedKeys={new Set()}
          heatmapMode
          heatmapData={heatmapData}
        />
      )}

      <div className={styles.errorSection}>
        <h4 className={styles.errorTitle}>Проблемные клавиши</h4>
        <div className={styles.errorList}>
          {Object.entries(errorHeatmap)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 5)
            .map(([key, count]) => (
              <div key={key} className={styles.errorItem}>
                <span className={styles.errorKey}>{key.toUpperCase()}</span>
                <div className={styles.errorBar}>
                  <div 
                    className={styles.errorBarFill}
                    style={{ width: `${(count / totalErrors) * 100}%` }}
                  />
                </div>
                <span className={styles.errorValue}>{count}</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};