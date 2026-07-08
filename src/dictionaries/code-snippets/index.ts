import { pythonSnippets } from './python';
import { javascriptSnippets } from './javascript';
import { goSnippets } from './go';
import { yamlSnippets } from './yaml';
import { dockerfileSnippets } from './dockerfile';
import { bashSnippets } from './bash';

export type CodeLanguage = 'python' | 'javascript' | 'go' | 'yaml' | 'dockerfile' | 'bash';

export const CODE_SNIPPETS: Record<CodeLanguage, string[]> = {
  python: pythonSnippets,
  javascript: javascriptSnippets,
  go: goSnippets,
  yaml: yamlSnippets,
  dockerfile: dockerfileSnippets,
  bash: bashSnippets
};

export function getRandomSnippet(language: CodeLanguage): string {
  const snippets = CODE_SNIPPETS[language];
  return snippets[Math.floor(Math.random() * snippets.length)];
}

export function getAllCodeLanguages(): CodeLanguage[] {
  return Object.keys(CODE_SNIPPETS) as CodeLanguage[];
}