import React from 'react';
import styles from './Logo.module.css';

export const Logo: React.FC = () => (
  <div className={styles.logo}>
    <div className={styles.dots}>
      {Array.from({ length: 9 }, (_, i) => (
        <div
          key={i}
          className={styles.dot}
          style={{ animationDelay: `${i * 0.08}s` }}
        />
      ))}
    </div>
    <span className={styles.wordmark}>TypeFlow</span>
  </div>
);