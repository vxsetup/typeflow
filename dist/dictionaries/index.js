import { commonWordsEn } from './en/common';
import { programmingWordsEn } from './en/programming';
import { dockerWordsEn } from './en/docker';
import { kubernetesWordsEn } from './en/kubernetes';
import { devopsToolsEn } from './en/devops-tools';
import { quotesEn } from './en/quotes';
import { commonWordsRu } from './ru/common';
import { programmingWordsRu } from './ru/programming';
import { devopsWordsRu } from './ru/devops';
const DICTIONARIES = {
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
export function getDictionary(language, category = 'common') {
    return DICTIONARIES[language]?.[category] || DICTIONARIES[language]?.common || [];
}
export function getAllCategories(language) {
    return Object.keys(DICTIONARIES[language] || {});
}
export { quotesEn };
// Экспорт всех словарей отдельно
export { commonWordsEn, programmingWordsEn, dockerWordsEn, kubernetesWordsEn, devopsToolsEn, commonWordsRu, };
