import React, { useEffect, useRef } from 'react';
import type { TypingResult } from '@/types/typing';
import styles from './ResultsScreen.module.css';

interface Props {
  result: TypingResult;
  wpmHistory: { time: number; wpm: number }[];
  onRestart: () => void;
  onNewTest: () => void;
}

export const ResultsScreen: React.FC<Props> = ({
  result, wpmHistory, onRestart, onNewTest
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || wpmHistory.length < 2) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    const pad = { t: 10, r: 10, b: 24, l: 32 };
    const iW = W - pad.l - pad.r;
    const iH = H - pad.t - pad.b;

    ctx.clearRect(0, 0, W, H);

    const maxY = Math.max(...wpmHistory.map(p => p.wpm), 1);
    const pts = wpmHistory.map((p, i) => ({
      x: pad.l + (i / (wpmHistory.length - 1)) * iW,
      y: pad.t + (1 - p.wpm / maxY) * iH,
    }));

    // Grid
    ctx.strokeStyle = '#1e1e1e';
    ctx.lineWidth = 1;
    [0, 0.25, 0.5, 0.75, 1].forEach(t => {
      const y = pad.t + t * iH;
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
      ctx.fillStyle = '#3a3a3c';
      ctx.font = '9px JetBrains Mono';
      ctx.textAlign = 'right';
      ctx.fillText(String(Math.round(maxY * (1 - t))), pad.l - 4, y + 3);
    });

    // Fill
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pad.t + iH);
    pts.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.lineTo(pts[pts.length - 1].x, pad.t + iH);
    ctx.closePath();
    ctx.fillStyle = 'rgba(226,183,20,0.07)';
    ctx.fill();

    // Line
    ctx.beginPath();
    ctx.strokeStyle = 'var(--accent, #e2b714)';
    ctx.lineWidth = 1.5;
    ctx.lineJoin = 'round';
    pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
    ctx.stroke();
  }, [wpmHistory]);

  const grade = result.wpm >= 100 ? 'S'
    : result.wpm >= 80 ? 'A'
    : result.wpm >= 60 ? 'B'
    : result.wpm >= 40 ? 'C' : 'D';

  return (
    <div className={styles.wrap}>
      {/* Главные числа */}
      <div className={styles.mainRow}>
        <Stat big label="wpm"      value={result.wpm} />
        <Stat big label="acc"      value={`${result.accuracy}%`} />
        <Stat      label="raw"     value={result.rawWpm} dim />
        <Stat      label="ошибки"  value={result.errors} dim />
        <Stat      label="время"   value={`${result.timeElapsed.toFixed(0)}с`} dim />
        <div className={styles.grade}>{grade}</div>
      </div>

      {/* График */}
      {wpmHistory.length >= 2 && (
        <div className={styles.chart}>
          <div className={styles.chartLabel}>wpm</div>
          <canvas ref={canvasRef} width={700} height={130} className={styles.canvas} />
        </div>
      )}

      {/* Кнопки */}
      <div className={styles.actions}>
        <button className={styles.btnPrimary} onClick={onRestart}>
          ↺ повторить
        </button>
        <button className={styles.btnGhost} onClick={onNewTest}>
          новый текст
        </button>
      </div>

      <p className={styles.hint}>
        <kbd className={styles.kbd}>tab</kbd> — быстрый перезапуск
      </p>
    </div>
  );
};

const Stat: React.FC<{
  label: string;
  value: string | number;
  big?: boolean;
  dim?: boolean;
}> = ({ label, value, big, dim }) => (
  <div className={`${styles.stat} ${big ? styles.statBig : ''} ${dim ? styles.statDim : ''}`}>
    <span className={styles.statVal}>{value}</span>
    <span className={styles.statLabel}>{label}</span>
  </div>
);