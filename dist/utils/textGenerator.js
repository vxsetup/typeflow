import { getDictionary } from '@/dictionaries';
import { CODE_SNIPPETS } from '@/dictionaries/code-snippets';
export function generateText(options) {
    const { mode, language, wordCount = 50, category, codeLanguage, includePunctuation, includeNumbers } = options;
    switch (mode) {
        case 'code':
            return generateCodeText(codeLanguage || 'javascript');
        case 'devops':
            return generateWordsText(language, category || 'devops', wordCount, includePunctuation);
        case 'words':
        default:
            return generateWordsText(language, category || 'common', wordCount, includePunctuation, includeNumbers);
    }
}
function generateWordsText(language, category, count, includePunctuation = false, includeNumbers = false) {
    const dictionary = getDictionary(language, category);
    const words = [];
    for (let i = 0; i < count; i++) {
        let word = dictionary[Math.floor(Math.random() * dictionary.length)];
        if (includeNumbers && Math.random() < 0.1) {
            word = String(Math.floor(Math.random() * 1000));
        }
        if (includePunctuation && Math.random() < 0.15) {
            const punctuation = ['.', ',', '!', '?'];
            word += punctuation[Math.floor(Math.random() * punctuation.length)];
        }
        words.push(word);
    }
    return words.join(' ');
}
function generateCodeText(codeLanguage) {
    const snippets = CODE_SNIPPETS[codeLanguage];
    return snippets[Math.floor(Math.random() * snippets.length)];
}
export function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}
