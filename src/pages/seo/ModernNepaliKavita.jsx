import React from 'react';
import SEO from '../../components/SEO';
import { Link } from 'react-router-dom';

const ModernNepaliKavita = () => {
    return (
        <div className="content-paper" style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
            <SEO
                title="Modern Nepali Poetry (आधुनिक नेपाली कविता) | Romanticism, Tesro Aayam & Satire"
                description="Explore the transformation of modern Nepali poetry after 1934: Gopal Prasad Rimal's free verse, Devkota's romanticism, Tesro Aayam experimentalism, and Bhupi Sherchan's satire."
                keywords="Modern Nepali Poetry, Adhunik Nepali Kavita, Bhupi Sherchan, Gopal Prasad Rimal, Tesro Aayam, Contemporary Nepali Poets"
                publishedTime="2026-02-17T00:00:00+05:30"
                article={true}
            />

            <header style={{ marginBottom: '40px', borderBottom: '1px solid #eee', paddingBottom: '20px' }}>
                <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '38px', color: 'var(--primary-maroon)', marginBottom: '16px' }}>
                    Modern Nepali Poetry: Experiments &amp; Trends
                    <span style={{ display: 'block', fontSize: '20px', color: 'var(--text-muted)', marginTop: '8px', fontWeight: 500 }}>
                        आधुनिक नेपाली कविता: प्रयोग र प्रवृत्ति
                    </span>
                </h1>
                <p style={{ fontSize: '18px', lineHeight: '1.75', color: 'var(--text-charcoal)' }}>
                    After 1934 CE (1991 BS), Nepali poetry underwent a creative revolution. Casting off rigid classical constraints, poets embraced free verse, vivid symbolism, psychological realism, and bold social critique.
                </p>
            </header>

            <article style={{ fontSize: '17px', lineHeight: '1.8', color: 'var(--text-charcoal)' }}>
                <section style={{ marginBottom: '28px' }}>
                    <h2>1. Dawn of Modernism: Sharada, Devkota &amp; Rimal</h2>
                    <p>
                        With the founding of the literary magazine <em>Sharada</em>, modern Nepali verse found its voice. <strong>Gopal Prasad Rimal</strong>'s revolutionary <em>Aamako Sapana</em> ("A Mother's Dream") pioneered free verse in Nepali, while <strong>Laxmiprasad Devkota</strong>'s fiery poem <em>Pagal</em> ("The Lunatic") challenged mechanical rationalism in defense of imagination, empathy, and human dignity.
                    </p>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>2. Experimentalism &amp; Tesro Aayam (प्रयोगवादी धारा)</h2>
                    <p>
                        During the 1960s, poets <strong>Mohan Koirala</strong>, <strong>Bairagi Kainla</strong>, <strong>Ishwar Ballav</strong>, and critic <strong>Indra Bahadur Rai</strong> championed experimental and multidimensional writing through the <em>Tesro Aayam</em> (Third Dimension) movement. Rejecting flat linear description, they wove mythology, existential philosophy, and dense imagery into intellectually demanding verse.
                    </p>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>3. Accessible Satire: The Era of Bhupi Sherchan</h2>
                    <p>
                        Where experimental verse sometimes felt opaque to general readers, <strong>Bhupi Sherchan</strong> restored immediate emotional power through razor-sharp wit and lucid imagery in his iconic collection <em>Ghumne Mechmathi Andho Manchhe</em> ("A Blind Man on a Revolving Chair"). Classics like <em>Hallai Hallako Desh</em> remain bitingly relevant commentaries on rumor, apathy, and unfulfilled promise.
                    </p>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>4. Contemporary Inclusive Voices</h2>
                    <p>
                        Since the 1990s, Nepali poetry has grown richly pluralistic—amplifying voices of women, marginalized communities, regional hills, and global diasporas. Poems such as Shrawan Mukarung's <em>Bise Nagarchiko Bayan</em> examine history through the eyes of ordinary citizens, continuing poetry's long dialogue with justice and belonging.
                    </p>
                </section>

                <section style={{ marginTop: '40px', padding: '24px', background: 'var(--bg-paper)', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)' }}>
                    <h3 style={{ fontSize: '22px', marginBottom: '16px' }}>Related Reading</h3>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li style={{ marginBottom: '12px' }}>
                            <Link to="/nepali-kavita" style={{ color: 'var(--primary-maroon)', textDecoration: 'underline', fontWeight: 600 }}>
                                Nepali Poetry Hub &rarr;
                            </Link>
                        </li>
                        <li style={{ marginBottom: '12px' }}>
                            <Link to="/nepali-literary-movements" style={{ color: 'var(--primary-maroon)', textDecoration: 'underline', fontWeight: 600 }}>
                                Landmark Nepali Literary Movements &rarr;
                            </Link>
                        </li>
                        <li>
                            <Link to="/poems" style={{ color: 'var(--primary-maroon)', textDecoration: 'underline', fontWeight: 600 }}>
                                Read Modern Poems by Dr. Tilak Sarmah &rarr;
                            </Link>
                        </li>
                    </ul>
                </section>
            </article>
        </div>
    );
};

export default ModernNepaliKavita;
