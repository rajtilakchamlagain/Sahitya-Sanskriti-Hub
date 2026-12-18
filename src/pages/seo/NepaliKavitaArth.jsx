import React from 'react';
import SEO from '../../components/SEO';
import { Link } from 'react-router-dom';
import SummaryBox from '../../components/SummaryBox';

const NepaliKavitaArth = () => {
    return (
        <div className="content-paper" style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
            <SEO
                title="How to Analyze Nepali Poetry (सप्रसंग व्याख्या) | Meaning, Rasa & Alankar Guide"
                description="A complete academic study guide to interpreting Nepali poetry: understanding Sabda Shakti (Abhidha, Lakshana, Vyanjana), Rasa, Alankar, and writing Saprasanga Vyakhya."
                keywords="Poem Analysis Guide, Nepali Kavita Arth, Sabda Shakti, Rasa and Alankar, Saprasanga Vyakhya"
                publishedTime="2026-02-17T00:00:00+05:30"
                article={true}
            />

            <header style={{ marginBottom: '40px', borderBottom: '1px solid #eee', paddingBottom: '20px' }}>
                <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '38px', color: 'var(--primary-maroon)', marginBottom: '16px' }}>
                    Nepali Poetry Analysis: Meaning, Poetics &amp; Interpretation
                    <span style={{ display: 'block', fontSize: '20px', color: 'var(--text-muted)', marginTop: '8px', fontWeight: 500 }}>
                        नेपाली कविताको अर्थ र सप्रसंग व्याख्या विधि
                    </span>
                </h1>

                <SummaryBox
                    title="Framework for Literary Analysis"
                    definition="True poetic interpretation goes beyond literal dictionary definitions—unlocking layered meaning through Sabda Shakti (word power), Rasa (aesthetic emotion), and Alankar (figurative craft)."
                    takeaway="Mastering structured contextual analysis (Saprasanga Vyakhya) connects students and readers directly to the poet's emotional core and social vision."
                />

                <p style={{ fontSize: '18px', lineHeight: '1.75', color: 'var(--text-charcoal)' }}>
                    Understanding great poetry requires sensitivity to both sound and layered suggestion. This guide outlines classical Eastern poetic tools and practical essay steps for writing insightful literary criticism.
                </p>
            </header>

            <article style={{ fontSize: '17px', lineHeight: '1.8', color: 'var(--text-charcoal)' }}>
                <section style={{ marginBottom: '28px' }}>
                    <h2>1. Sabda Shakti: The Three Powers of Words (शब्दशक्ति)</h2>
                    <p>Classical Sanskrit and Nepali poetics classify verbal meaning into three distinct levels:</p>
                    <ul>
                        <li><strong>Abhidha (अभिधा — Literal Meaning):</strong> The direct dictionary sense of a word (e.g., <em>"river"</em> meaning a flowing stream of water).</li>
                        <li><strong>Lakshana (लक्षणा — Figurative/Implied Meaning):</strong> Meaning extended beyond literal sense when direct sense falls short (e.g., calling a gentle person "a lamb").</li>
                        <li><strong>Vyanjana (व्यञ्जना — Suggestive/Poetic Resonance):</strong> Subtle emotional or situational meaning inferred from context (e.g., <em>"the sun has set"</em> suggesting aging, longing, or the close of an era).</li>
                    </ul>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>2. Rasa (रस) and Alankar (अलङ्कार)</h2>
                    <p>
                        If <strong>Alankar</strong> (figures of speech such as alliteration/<em>Anupras</em>, simile/<em>Upama</em>, metaphor/<em>Rupak</em>, and personification/<em>Manavikaran</em>) ornaments a poem's form, <strong>Rasa</strong> is the emotional essence savored by the reader—spanning <em>Shringara</em> (love/beauty), <em>Veera</em> (courage), <em>Karuna</em> (compassion), and <em>Shanta</em> (peace).
                    </p>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>3. Four Steps to Write a 'Saprasanga Vyakhya' (सप्रसंग व्याख्या)</h2>
                    <ol>
                        <li><strong>Sandarbha (Context / Citation):</strong> Identify the poem's title, author, and collection or literary era.</li>
                        <li><strong>Prasanga (Situation):</strong> Briefly explain the immediate situation or speaker's mood within the stanza.</li>
                        <li><strong>Vyakhya (Detailed Explication):</strong> Unpack both surface meaning and deeper symbols, imagery, and philosophical message.</li>
                        <li><strong>Vishesha Prapti (Critical Note):</strong> Highlight diction, meter or free-verse rhythm, figures of speech, and enduring relevance.</li>
                    </ol>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>4. Critical &amp; Comparative Reading</h2>
                    <p>
                        Strong literary essays place a poem inside its historical and social moment. Comparing how two poets treat a shared theme—such as revolutionary motherhood in Gopal Prasad Rimal's <em>Aamako Sapana</em> versus cosmic restlessness in Laxmiprasad Devkota's <em>Pagal</em>—deepens insight and analytical rigor.
                    </p>
                </section>

                <section style={{ marginTop: '48px', paddingTop: '32px', borderTop: '2px solid var(--accent-gold)' }}>
                    <h2 style={{ marginBottom: '24px' }}>Frequently Asked Questions (FAQ)</h2>

                    <div style={{ marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '20px', color: 'var(--text-main)', marginBottom: '8px' }}>1. What is the difference between 'Bhava Vistar' and 'Saprasanga Vyakhya'?</h3>
                        <p><em>Bhava Vistar</em> expands the general idea of a standalone proverb or line, whereas <em>Saprasanga Vyakhya</em> requires citing the exact poem, poet, and narrative context before interpreting its lines.</p>
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '20px', color: 'var(--text-main)', marginBottom: '8px' }}>2. How do you identify a poem's central theme (Mool Bhava)?</h3>
                        <p>Read the entire poem from start to finish, note recurring symbols and emotional shifts, and ask what universal human truth or question remains after the final line.</p>
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '20px', color: 'var(--text-main)', marginBottom: '8px' }}>3. Why does word choice (Shabda Chayan) matter so much?</h3>
                        <p>Synonyms carry distinct emotional weights. Choosing a word rooted in rural folk speech evokes warmth and earthiness, while Sanskritized diction creates solemnity and philosophical grandeur.</p>
                    </div>
                </section>

                <section style={{ marginTop: '40px', padding: '24px', background: 'var(--bg-paper)', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)' }}>
                    <h3 style={{ fontSize: '22px', marginBottom: '16px' }}>Helpful Links</h3>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li style={{ marginBottom: '12px' }}>
                            <Link to="/poems" style={{ color: 'var(--primary-maroon)', textDecoration: 'underline', fontWeight: 600 }}>
                                Read Poems with Full English Analyses &rarr;
                            </Link>
                        </li>
                        <li style={{ marginBottom: '12px' }}>
                            <Link to="/nepali-sahitya" style={{ color: 'var(--primary-maroon)', textDecoration: 'underline', fontWeight: 600 }}>
                                Literary Theory &amp; History &rarr;
                            </Link>
                        </li>
                        <li>
                            <Link to="/author/dr-tilak-sarmah" style={{ color: 'var(--primary-maroon)', textDecoration: 'underline', fontWeight: 600 }}>
                                Scholarly Profile of Dr. Tilak Sarmah &rarr;
                            </Link>
                        </li>
                    </ul>
                </section>
            </article>
        </div>
    );
};

export default NepaliKavitaArth;
