import { commonWordsEn } from './en/common';
import { programmingWordsEn } from './en/programming';
import { dockerWordsEn } from './en/docker';
import { kubernetesWordsEn } from './en/kubernetes';
import { devopsToolsEn } from './en/devops-tools';
import { quotesEn } from './en/quotes';

import { commonWordsRu } from './ru/common';
import { programmingWordsRu } from './ru/programming';
import { devopsWordsRu } from './ru/devops';

import type { Language, TypingMode } from '@/types/typing';

export interface DictionaryConfig {
  language: Language;
  mode: TypingMode;
  category?: string;
}

const DICTIONARIES: Record<Language, Record<string, string[]>> = {
  en: {
    common: commonWordsEn,
    programming: programmingWordsEn,
    docker: dockerWordsEn,
    kubernetes: kubernetesWordsEn,
    devops: devopsToolsEn,
  },
  ru: {
    common: commonWordsRu,
    programming: programmingWordsRu,
    devops: devopsWordsRu,
  }
};

export function getDictionary(language: Language, category: string = 'common'): string[] {
  return DICTIONARIES[language]?.[category] || DICTIONARIES[language]?.common || [];
}

export function getAllCategories(language: Language): string[] {
  return Object.keys(DICTIONARIES[language] || {});
}

export { quotesEn };
export type { Quote } from './en/quotes';

// Экспорт всех словарей отдельно
export {
  commonWordsEn,
  programmingWordsEn,
  dockerWordsEn,
  kubernetesWordsEn,
  devopsToolsEn,
  commonWordsRu,
  programmingWordsRu,
  devopsWordsRu
};