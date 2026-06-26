import { useState, useEffect, useMemo } from 'react';
import { en, es, Language, Translation } from '../localization/en';

const translations: { [key in Language]: Translation } = { en, es };

export const useLocalization = () => {
    const getInitialLanguage = (): Language => {
        const savedLang = localStorage.getItem('art-analysis-language') as Language;
        if (savedLang && ['en', 'es'].includes(savedLang)) {
            return savedLang;
        }
        const browserLang = navigator.language.split('-')[0];
        return browserLang === 'es' ? 'es' : 'en';
    };

    const [lang, setLang] = useState<Language>(getInitialLanguage);

    useEffect(() => {
        localStorage.setItem('art-analysis-language', lang);
    }, [lang]);

    const t = useMemo(() => translations[lang], [lang]);

    return { lang, setLanguage: setLang, t };
};
