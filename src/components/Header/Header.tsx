import React from 'react';
import { DotLogo } from './DotLogo';
import styles from './Header.module.css';

export const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <DotLogo />
        <span className={styles.title}>TypeFlow</span>
      </div>
      <div className={styles.right}>
        <span className={styles.tagline}>Nothing Typing Experience</span>
      </div>
    </header>
  );
};