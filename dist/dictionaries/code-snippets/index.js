import { pythonSnippets } from './python';
import { javascriptSnippets } from './javascript';
import { goSnippets } from './go';
import { yamlSnippets } from './yaml';
import { dockerfileSnippets } from './dockerfile';
import { bashSnippets } from './bash';
export const CODE_SNIPPETS = {
    python: pythonSnippets,
    javascript: javascriptSnippets,
    go: goSnippets,
    yaml: yamlSnippets,
    dockerfile: dockerfileSnippets,
    bash: bashSnippets
};
export function getRandomSnippet(language) {
    const snippets = CODE_SNIPPETS[language];
    return snippets[Math.floor(Math.random() * snippets.length)];
}
export function getAllCodeLanguages() {
    return Object.keys(CODE_SNIPPETS);
}
