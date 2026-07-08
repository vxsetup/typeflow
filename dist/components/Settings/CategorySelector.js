import React from 'react';
import clsx from 'clsx';
import { getAllCategories } from '@/dictionaries';
import styles from './CategorySelector.module.css';
const CATEGORY_LABELS = {
    common: 'Общие',
    programming: 'Программирование',
    docker: 'Docker',
    kubernetes: 'Kubernetes',
    devops: 'DevOps'
};
export const CategorySelector = ({ language, category, onChange }) => {
    const categories = getAllCategories(language);
    return (<div className={styles.container}>
      {categories.map(cat => (<button key={cat} className={clsx(styles.chip, category === cat && styles.active)} onClick={() => onChange(cat)}>
          {CATEGORY_LABELS[cat] || cat}
        </button>))}
    </div>);
};
