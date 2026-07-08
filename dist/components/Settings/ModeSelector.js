import React from 'react';
import clsx from 'clsx';
import styles from './ModeSelector.module.css';
const MODES = [
    { value: 'words', label: 'Слова' },
    { value: 'code', label: 'Код' },
    { value: 'devops', label: 'DevOps' },
    { value: 'quotes', label: 'Цитаты' },
];
export const ModeSelector = ({ mode, onChange }) => {
    return (<div className={styles.container}>
      {MODES.map(({ value, label }) => (<button key={value} className={clsx(styles.button, mode === value && styles.active)} onClick={() => onChange(value)}>
          {label}
        </button>))}
    </div>);
};
