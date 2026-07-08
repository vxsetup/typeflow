import React from 'react';
import clsx from 'clsx';
import styles from './LanguageSelector.module.css';
export const LanguageSelector = ({ language, onChange }) => {
    return (<div className={styles.container}>
      <button className={clsx(styles.button, language === 'en' && styles.active)} onClick={() => onChange('en')}>
        EN
      </button>
      <button className={clsx(styles.button, language === 'ru' && styles.active)} onClick={() => onChange('ru')}>
        RU
      </button>
    </div>);
};
