import React, { useMemo } from 'react';
import type { KeyboardLayout, KeyDefinition } from '@/types/keyboard';
import styles from './HeatmapOverlay.module.css';

interface HeatmapOverlayProps {
  layout:          KeyboardLayout;
  keyPressHistory: { key: string; correct: boolean }[];
}

interface KeyStats {
  total:  number;
  errors: number;
}

export const HeatmapOverlay: React.FC<HeatmapOverlayProps> = ({
  layout,
  keyPressHistory,
}) => {
  const stats = useMemo(() => {
    const map: Record<string, KeyStats> = {};
    for (const { key, correct } of keyPressHistory) {
      const k = key.toLowerCase();
      if (!map[k]) map[k] = { total: 0, errors: 0 };
      map[k].total++;
      if (!correct) map[k].errors++;
    }
    return map;
  }, [keyPressHistory]);

  const maxTotal = useMemo(
    () => Math.max(...Object.values(stats).map(s => s.total), 1),
    [stats]
  );

  const totalPresses = keyPressHistory.length;
  const totalErrors  = keyPressHistory.filter(k => !k.correct).length;

  const topErrors = useMemo(() =>
    Object.entries(stats)
      .filter(([, s]) => s.errors > 0)
      .sort(([, a], [, b]) => b.errors - a.errors)
      .slice(0, 8),
    [stats]
  );

  const renderKey = (keyDef: KeyDefinition) => {
    const s     = stats[keyDef.key.toLowerCase()];
    const heat  = s ? s.total / maxTotal : 0;
    const error = s && s.total > 0 ? s.errors / s.total : 0;

    // Цвет: от прозрачного до красного (ошибки) или белого (правильные)
    const bg = heat > 0
      ? error > 0.3
        ? `rgba(255, 59, 48, ${Math.min(heat * 0.9, 0.85)})`
        : `rgba(255, 0, 0, ${Math.min(heat * 0.7, 0.7)})`
      : undefined;

    return (
      <div
        key={`${keyDef.row}-${keyDef.col}`}
        className={`${styles.key}${keyDef.isThumb ? ` ${styles.thumb}` : ''}`}
        style={bg ? { background: bg, borderColor: 'transparent' } : undefined}
        title={s ? `${s.total} нажатий, ${s.errors} ошибок` : keyDef.label}
      >
        <span className={styles.label}>{keyDef.label}</span>
        {s && s.total > 0 && (
          <span className={styles.count}>{s.total}</span>
        )}
      </div>
    );
  };

  return (
    <div className={styles.wrap}>
      {/* Клавиатура с тепловой картой */}
      <div className={styles.keyboard}>
        <div className={styles.half}>
          {layout.leftHalf.map((row, ri) => (
            <div key={ri} className={styles.row}>
              {row.map(k => renderKey(k))}
            </div>
          ))}
          {layout.thumbClusterLeft && (
            <div className={`${styles.row} ${styles.thumb}`}>
              {layout.thumbClusterLeft.map(k => renderKey(k))}
            </div>
          )}
        </div>

        <div className={styles.gutter} />

        <div className={styles.half}>
          {layout.rightHalf.map((row, ri) => (
            <div key={ri} className={styles.row}>
              {row.map(k => renderKey(k))}
            </div>
          ))}
          {layout.thumbClusterRight && (
            <div className={`${styles.row} ${styles.thumb}`}>
              {layout.thumbClusterRight.map(k => renderKey(k))}
            </div>
          )}
        </div>
      </div>

      {/* Легенда */}
      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <div className={styles.legendColor} style={{ background: 'rgba(255,0,0,0.6)' }} />
          <span>часто</span>
        </div>
        <div className={styles.legendItem}>
          <div className={styles.legendColor} style={{ background: 'rgba(255,59,48,0.7)' }} />
          <span>ошибки</span>
        </div>
        <div className={styles.legendItem}>
          <div className={styles.legendColor} style={{ background: 'var(--bg-tertiary)' }} />
          <span>редко</span>
        </div>
      </div>

      {/* Статистика */}
      <div className={styles.statsRow}>
        <div className={styles.statBox}>
          <span className={styles.statNum}>{totalPresses}</span>
          <span className={styles.statLbl}>нажатий</span>
        </div>
        <div className={styles.statBox}>
          <span className={styles.statNum} style={{ color: 'var(--error)' }}>
            {totalErrors}
          </span>
          <span className={styles.statLbl}>ошибок</span>
        </div>
        <div className={styles.statBox}>
          <span className={styles.statNum}>
            {totalPresses > 0
              ? `${Math.round((1 - totalErrors / totalPresses) * 100)}%`
              : '—'}
          </span>
          <span className={styles.statLbl}>точность</span>
        </div>
      </div>

      {/* Топ проблемных клавиш */}
      {topErrors.length > 0 && (
        <div className={styles.errorTable}>
          <div className={styles.errorTitle}>Проблемные клавиши</div>
          {topErrors.map(([key, s]) => (
            <div key={key} className={styles.errorRow}>
              <span className={styles.errorKey}>{key.toUpperCase()}</span>
              <div className={styles.errorBar}>
                <div
                  className={styles.errorFill}
                  style={{ width: `${(s.errors / (topErrors[0][1].errors || 1)) * 100}%` }}
                />
              </div>
              <span className={styles.errorCount}>{s.errors}</span>
            </div>
          ))}
        </div>
      )}

      {totalPresses === 0 && (
        <div className={styles.empty}>
          Начни печатать, чтобы увидеть тепловую карту
        </div>
      )}
    </div>
  );
};