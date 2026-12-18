import React from 'react';
import { useReadingLanguage } from '../context/ReadingLanguageContext';

/**
 * High-visibility, age-friendly global 3-language switcher (Nepali / Hindi / English)
 * Order requested: Nepali first, Hindi second, English third (with English selected by default).
 * Connected globally via ReadingLanguageContext so changing once updates the entire site.
 */
const EditionLanguageBar = ({ mode: propMode, onChange: propOnChange, theme = 'light', style = {} }) => {
    const { readingMode: globalMode, setReadingMode: setGlobalMode } = useReadingLanguage();
    const mode = propMode ?? globalMode;
    const onChange = propOnChange ?? setGlobalMode;

    const isDark = theme === 'dark';

    const containerBg = isDark
        ? 'linear-gradient(135deg, rgba(212, 175, 55, 0.14) 0%, rgba(30, 20, 15, 0.85) 100%)'
        : 'linear-gradient(135deg, rgba(139, 0, 0, 0.06) 0%, rgba(212, 175, 55, 0.12) 100%)';

    const borderColor = isDark
        ? 'rgba(212, 175, 55, 0.45)'
        : 'rgba(139, 0, 0, 0.22)';

    const headingColor = isDark ? '#F5E6C4' : '#5c1a1b';
    const subColor = isDark ? 'rgba(255, 255, 255, 0.82)' : '#555';

    // Exact order: Nepali -> Hindi -> English (with English default selected)
    const options = [
        { id: 'nepali', flag: '🇳🇵', primary: 'नेपाली', sub: 'Nepali • मूल पाठ', highlight: true },
        { id: 'hindi', flag: '🇮🇳', primary: 'हिन्दी', sub: 'Hindi संस्करण' },
        { id: 'english', flag: '🇬🇧', primary: 'English', sub: 'Default Edition' }
    ];

    return (
        <div
            role="region"
            aria-label="Global Reading Language Switcher"
            style={{
                background: containerBg,
                border: `2px solid ${borderColor}`,
                borderRadius: '18px',
                padding: '18px 20px',
                marginBottom: '28px',
                boxShadow: isDark
                    ? '0 10px 30px rgba(0, 0, 0, 0.35)'
                    : '0 8px 24px rgba(139, 0, 0, 0.08)',
                ...style
            }}
        >
            <style>{`
                @keyframes langBounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(4px); }
                }
                @keyframes nepaliPulse {
                    0%, 100% { box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.45); }
                    50% { box-shadow: 0 0 0 6px rgba(212, 175, 55, 0); }
                }
                .edition-lang-btn {
                    transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
                }
                .edition-lang-btn:hover {
                    transform: translateY(-2px);
                }
                .edition-lang-btn:active {
                    transform: scale(0.98);
                }
            `}</style>

            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '8px',
                marginBottom: '14px'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '22px', lineHeight: 1 }}>🌐</span>
                    <div>
                        <div style={{
                            fontSize: '15px',
                            fontWeight: 700,
                            color: headingColor,
                            lineHeight: 1.3
                        }}>
                            पढ्ने भाषा छान्नुहोस् • भाषा चुनें • Choose Language
                        </div>
                        <div style={{
                            fontSize: '13px',
                            color: subColor,
                            marginTop: '2px'
                        }}>
                            Applies across all articles, poems, stories &amp; tributes
                        </div>
                    </div>
                </div>

                <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '12px',
                    fontWeight: 700,
                    padding: '5px 12px',
                    borderRadius: '999px',
                    backgroundColor: isDark ? 'rgba(212, 175, 55, 0.22)' : 'rgba(139, 0, 0, 0.1)',
                    color: isDark ? '#FFD54F' : '#8B0000',
                    animation: 'langBounce 1.8s infinite ease-in-out'
                }}>
                    👇 Select Language
                </span>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(115px, 1fr))',
                gap: '10px'
            }}>
                {options.map((opt) => {
                    const isActive = mode === opt.id;
                    const activeBg = isDark ? '#D4AF37' : '#8B0000';
                    const activeText = isDark ? '#1a120b' : '#ffffff';
                    const inactiveBg = isDark ? 'rgba(255, 255, 255, 0.08)' : '#ffffff';
                    const inactiveText = isDark ? '#f5f0e6' : '#2c2c2c';
                    const inactiveBorder = opt.highlight
                        ? '2px solid #D4AF37'
                        : (isDark ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(0,0,0,0.14)');

                    return (
                        <button
                            key={opt.id}
                            type="button"
                            onClick={() => onChange(opt.id)}
                            className="edition-lang-btn"
                            aria-pressed={isActive}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                padding: '12px 12px',
                                minHeight: '54px',
                                borderRadius: '14px',
                                border: isActive ? `2px solid ${activeBg}` : inactiveBorder,
                                background: isActive ? activeBg : inactiveBg,
                                color: isActive ? activeText : inactiveText,
                                cursor: 'pointer',
                                textAlign: 'left',
                                boxShadow: isActive
                                    ? '0 6px 18px rgba(139, 0, 0, 0.25)'
                                    : '0 2px 8px rgba(0, 0, 0, 0.05)',
                                animation: (!isActive && opt.highlight) ? 'nepaliPulse 2.4s infinite' : 'none'
                            }}
                        >
                            <span style={{ fontSize: '20px', lineHeight: 1 }}>{opt.flag}</span>
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                <span style={{ fontSize: '15px', fontWeight: 700, lineHeight: 1.2 }}>
                                    {opt.primary}
                                </span>
                                <span style={{
                                    fontSize: '11px',
                                    opacity: isActive ? 0.9 : 0.72,
                                    fontWeight: 500,
                                    marginTop: '2px'
                                }}>
                                    {opt.sub}
                                </span>
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default EditionLanguageBar;
