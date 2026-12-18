import React from 'react';
import { useReadingLanguage } from '../context/ReadingLanguageContext';

/**
 * Connected header/menu language selector synced with ReadingLanguageContext.
 * Order: Nepali -> Hindi -> English (with English default active).
 */
const LanguageSwitcher = () => {
    const { readingMode, setReadingMode } = useReadingLanguage();

    const langs = [
        { id: 'nepali', flag: '🇳🇵', label: 'नेपाली' },
        { id: 'hindi', flag: '🇮🇳', label: 'हिन्दी' },
        { id: 'english', flag: '🇬🇧', label: 'EN' }
    ];

    return (
        <div
            role="group"
            aria-label="Language Selector"
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '4px',
                borderRadius: '12px',
                backgroundColor: 'rgba(139, 0, 0, 0.06)',
                border: '1px solid rgba(139, 0, 0, 0.16)'
            }}
        >
            {langs.map((lang) => {
                const isActive = readingMode === lang.id;
                return (
                    <button
                        key={lang.id}
                        type="button"
                        onClick={() => setReadingMode(lang.id)}
                        aria-pressed={isActive}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '6px 10px',
                            borderRadius: '8px',
                            border: 'none',
                            cursor: 'pointer',
                            fontSize: '13px',
                            fontWeight: 700,
                            backgroundColor: isActive ? 'var(--primary-maroon)' : 'transparent',
                            color: isActive ? '#ffffff' : 'var(--text-main)',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        <span>{lang.flag}</span>
                        <span>{lang.label}</span>
                    </button>
                );
            })}
        </div>
    );
};

export default LanguageSwitcher;
