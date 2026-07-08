import { getDictionary } from '@/dictionaries';
import { CODE_SNIPPETS, type CodeLanguage } from '@/dictionaries/code-snippets';
import type { Language, TypingMode } from '@/types/typing';

export interface GenerateTextOptions {
  mode:               TypingMode;
  language:           Language;
  wordCount?:         number;
  category?:          string;
  codeLanguage?:      CodeLanguage;
  includePunctuation?: boolean;
  includeNumbers?:    boolean;
}

export function generateText(opts: GenerateTextOptions): string {
  const {
    mode, language, wordCount = 50, category,
    codeLanguage, includePunctuation = false, includeNumbers = false,
  } = opts;

  if (mode === 'code')
    return generateCodeText(codeLanguage ?? 'javascript');

  const cat = mode === 'devops' ? 'devops' : (category ?? 'common');
  return generateWordList(language, cat, wordCount, includePunctuation, includeNumbers);
}

// Используется для дозагрузки слов
export function generateWords(opts: Omit<GenerateTextOptions, 'mode' | 'wordCount'> & {
  mode:      TypingMode;
  category?: string;
}, count: number): string {
  const cat = opts.mode === 'devops' ? 'devops' : (opts.category ?? 'common');
  return generateWordList(
    opts.language, cat, count,
    opts.includePunctuation ?? false,
    opts.includeNumbers ?? false,
  );
}

function generateWordList(
  language:           Language,
  category:           string,
  count:              number,
  includePunctuation: boolean,
  includeNumbers:     boolean,
): string {
  const dict = getDictionary(language, category);
  if (!dict.length) return '';

  const words: string[] = [];
  for (let i = 0; i < count; i++) {
    let word = dict[Math.floor(Math.random() * dict.length)];
    if (includeNumbers && Math.random() < 0.08)
      word = String(Math.floor(Math.random() * 999));
    if (includePunctuation && Math.random() < 0.12) {
      const p = ['.', ',', '!', '?'];
      word += p[Math.floor(Math.random() * p.length)];
    }
    words.push(word);
  }
  return words.join(' ');
}

function generateCodeText(lang: CodeLanguage): string {
  const list = CODE_SNIPPETS[lang];
  if (!list?.length) return '';
  return list[Math.floor(Math.random() * list.length)];
}