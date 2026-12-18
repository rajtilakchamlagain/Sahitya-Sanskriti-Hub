import React, { createContext, useContext, useState } from 'react';

const STORAGE_KEY = 'sahitya_reading_lang';
const VALID_LANGS = ['english', 'nepali', 'hindi'];

const ReadingLanguageContext = createContext({
    readingMode: 'english',
    setReadingMode: () => {}
});

export const ReadingLanguageProvider = ({ children }) => {
    const [readingMode, setReadingModeState] = useState(() => {
        try {
            const saved = sessionStorage.getItem(STORAGE_KEY);
            if (saved && VALID_LANGS.includes(saved)) {
                return saved;
            }
        } catch {
            // Ignore storage errors
        }
        // Always default to 'english' on fresh visit / crawler load
        return 'english';
    });

    const setReadingMode = (lang) => {
        if (!VALID_LANGS.includes(lang)) return;
        setReadingModeState(lang);
        try {
            sessionStorage.setItem(STORAGE_KEY, lang);
        } catch {
            // Ignore storage errors
        }
    };

    return (
        <ReadingLanguageContext.Provider value={{ readingMode, setReadingMode }}>
            {children}
        </ReadingLanguageContext.Provider>
    );
};

export const useReadingLanguage = () => useContext(ReadingLanguageContext);
