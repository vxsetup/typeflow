import React from 'react';
import clsx from 'clsx';
import type { KeyboardLayout, KeyDefinition } from '@/types/keyboard';
import styles from './SplitKeyboard.module.css';

interface SplitKeyboardProps {
  layout: KeyboardLayout;
  activeKey: string | null;
  pressedKeys: Set<string>;
  heatmapMode?: boolean;
  heatmapData?: Record<string, number>;
}

export const SplitKeyboard: React.FC<SplitKeyboardProps> = ({
  layout,
  activeKey,
  pressedKeys,
  heatmapMode = false,
  heatmapData = {}
}) => {
  const renderKey = (keyDef: KeyDefinition, halfSide: 'left' | 'right') => {
    const isActive = activeKey === keyDef.key;
    const isPressed = pressedKeys.has(keyDef.key);
    const heatValue = heatmapData[keyDef.key] || 0;
    const maxHeat = Math.max(...Object.values(heatmapData), 1);
    const heatIntensity = heatValue / maxHeat;

    return (
      <div
        key={`${halfSide}-${keyDef.row}-${keyDef.col}`}
        className={clsx(
          styles.key,
          isActive && styles.active,
          isPressed && styles.pressed,
          keyDef.isThumb && styles.thumbKey
        )}
        style={heatmapMode ? {
          background: `rgba(255, 0, 0, ${heatIntensity * 0.8})`
        } : undefined}
        title={keyDef.label}
      >
        <span className={styles.keyLabel}>{keyDef.label}</span>
        {heatmapMode && heatValue > 0 && (
          <span className={styles.heatCount}>{heatValue}</span>
        )}
      </div>
    );
  };

  const renderHalf = (rows: KeyDefinition[][], side: 'left' | 'right') => (
    <div className={clsx(styles.keyboardHalf, styles[side])}>
      {rows.map((row, i) => (
        <div key={i} className={styles.keyRow}>
          {row.map(keyDef => renderKey(keyDef, side))}
        </div>
      ))}
    </div>
  );

  const renderThumbCluster = (
    keys: KeyDefinition[] | undefined, 
    side: 'left' | 'right'
  ) => {
    if (!keys) return null;
    
    return (
      <div className={clsx(styles.thumbCluster, styles[`thumb-${side}`])}>
        {keys.map(keyDef => renderKey(keyDef, side))}
      </div>
    );
  };

  return (
    <div className={styles.container}>
      <div className={styles.layoutName}>
        <span className={styles.dotIndicator} />
        {layout.name}
      </div>
      
      <div className={styles.keyboardWrapper}>
        <div className={styles.halfContainer}>
          {renderHalf(layout.leftHalf, 'left')}
          {renderThumbCluster(layout.thumbClusterLeft, 'left')}
        </div>
        
        <div className={styles.gap} />
        
        <div className={styles.halfContainer}>
          {renderHalf(layout.rightHalf, 'right')}
          {renderThumbCluster(layout.thumbClusterRight, 'right')}
        </div>
      </div>
    </div>
  );
};