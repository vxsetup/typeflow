import React from 'react';
import clsx from 'clsx';
import { getAllCategories } from '@/dictionaries';
import type { Language } from '@/types/typing';
import styles from './CategorySelector.module.css';

interface CategorySelectorProps {
  language: Language;
  category: string;
  onChange: (category: string) => void;
}

const CATEGORY_LABELS: Record<string, string> = {
  common: 'Общие',
  programming: 'Программирование',
  docker: 'Docker',
  kubernetes: 'Kubernetes',
  devops: 'DevOps'
};

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  language,
  category,
  onChange
}) => {
  const categories = getAllCategories(language);

  return (
    <div className={styles.container}>
      {categories.map(cat => (
        <button
          key={cat}
          className={clsx(styles.chip, category === cat && styles.active)}
          onClick={() => onChange(cat)}
        >
          {CATEGORY_LABELS[cat] || cat}
        </button>
      ))}
    </div>
  );
};