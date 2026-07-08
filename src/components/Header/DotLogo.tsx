import React from 'react';
import styles from './DotLogo.module.css';

export const DotLogo: React.FC = () => {
  return (
    <div className={styles.logo}>
      {Array.from({ length: 9 }).map((_, i) => (
        <div 
          key={i} 
          className={styles.dot}
          style={{ animationDelay: `${i * 0.1}s` }}
        />
      ))}
    </div>
  );
};