import React from 'react';
import SEO from '../../components/SEO';
import { Link } from 'react-router-dom';
import SummaryBox from '../../components/SummaryBox';

const NepaliKavita = () => {
    return (
        <div className="content-paper" style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
            <SEO
                title="Nepali Poetry (नेपाली कविता) | Classical Meters, Free Verse & Modern Trends"
                description="Explore the evolution of Nepali poetry (Nepali Kavita) from classical Sanskrit meters and romantic lyrics to prose poetry, progressive verse, Haiku, and Ghazals."
                keywords="Nepali Poetry, Nepali Kavita, Metrical Poetry, Prose Poetry, Modern Nepali Poets"
                publishedTime="2026-02-17T00:00:00+05:30"
                article={true}
            />

            <header style={{ marginBottom: '40px', borderBottom: '1px solid #eee', paddingBottom: '20px' }}>
                <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '38px', color: 'var(--primary-maroon)', marginBottom: '16px' }}>
                    Nepali Poetry: Evolution &amp; Modern Trends
                    <span style={{ display: 'block', fontSize: '20px', color: 'var(--text-muted)', marginTop: '8px', fontWeight: 500 }}>
                        नेपाली कविता: विकासक्रम र आधुनिक प्रवृत्तिहरू
                    </span>
                </h1>

                <SummaryBox
                    title="Essence of Nepali Poetry"
                    definition="Nepali Kavita expresses human sensitivity, reverence for nature, spiritual inquiry, and social conscience through either classical metrical cadence (Chhanda) or modern free verse (Gadya Kavita)."
                    takeaway="Across heroic ballads, Bhakti devotion, Lekhnath's classical perfection, Devkota's romantic brilliance, and contemporary free verse, poetry has always formed the backbone of Nepali letters."
                />

                <p style={{ fontSize: '18px', lineHeight: '1.75', color: 'var(--text-charcoal)' }}>
                    From Bhanubhakta's serene clarity to Laxmiprasad Devkota's sweeping imagination, Gopal Prasad Rimal's rebellious calls for justice, and Bhupi Sherchan's razor-sharp satire, <strong>Nepali poetry</strong> offers an extraordinary journey through Himalayan consciousness.
                </p>
            </header>

            <article style={{ fontSize: '17px', lineHeight: '1.8', color: 'var(--text-charcoal)' }}>
                <section style={{ marginBottom: '28px' }}>
                    <h2>1. Classical Metrical Poetry (छन्द कविता / Chhanda Kavita)</h2>
                    <p>
                        The foundational pillars of Nepali poetry rest upon classical Sanskrit prosody (<em>Chhanda</em>). Poets composed enduring epics in intricate meters such as <em>Shardulvikridita</em>, <em>Shikharini</em>, and <em>Mandakranta</em>. <strong>Kavishiromani Lekhnath Paudyal</strong> mastered metrical discipline with philosophical depth in works like <em>Tarun Tapasi</em>, while <strong>Rashtrakavi Madhav Prasad Ghimire</strong> infused classical rhythm with heartfelt folk tenderness in <em>Gauri</em>.
                    </p>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>2. Free Verse &amp; Prose Poetry (गद्य कविता / Gadya Kavita)</h2>
                    <p>
                        Breaking free from strict syllable rules in the mid-twentieth century, modern poets embraced <strong>prose poetry (Gadya Kavita)</strong> to capture everyday speech and urgent social struggles. Beginning with Gopal Prasad Rimal's landmark <em>Aamako Sapana</em> and reaching iconic clarity in Bhupi Sherchan's <em>Ghumne Mechmathi Andho Manchhe</em>, free verse gave voice to ordinary citizens.
                    </p>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>3. Progressive &amp; Social Conscience Poetry</h2>
                    <p>
                        Throughout struggles against autocracy and social inequality, poetry served as an instrument of awakening. Poets such as Siddhicharan Shrestha, Yuddha Prasad Mishra, and Parijat wrote fearlessly on behalf of the marginalized—blending lyrical intensity with moral courage.
                    </p>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>4. Experimentalism &amp; Contemporary Voices</h2>
                    <p>
                        In Darjeeling, Indra Bahadur Rai, Bairagi Kainla, and Ishwar Ballav launched the <strong>Tesro Aayam (Third Dimension)</strong> movement in 1963, urging poetry to move beyond flat emotionalism into three-dimensional philosophical depth. Today, contemporary poets explore identity, ecology, diaspora memory, and existential wonder.
                    </p>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>5. Ghazals, Muktaks &amp; Haiku in Nepali</h2>
                    <p>
                        Alongside longer poems, shorter forms thrive across literary gatherings. Introduced by Motiram Bhatta in the late nineteenth century, the <strong>Nepali Ghazal</strong>—built on <em>radif</em> and <em>kafiya</em> rhyme schemes—continues to captivate younger generations, while Japanese-inspired <em>Haiku</em> and four-line <em>Muktaks</em> remain immensely popular.
                    </p>
                </section>

                <section style={{ marginTop: '48px', paddingTop: '32px', borderTop: '2px solid var(--accent-gold)' }}>
                    <h2 style={{ marginBottom: '24px' }}>Frequently Asked Questions (FAQ)</h2>

                    <div style={{ marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '20px', color: 'var(--text-main)', marginBottom: '8px' }}>1. What is 'Bimba' (Imagery) in Nepali poetry?</h3>
                        <p><em>Bimba</em> refers to painting vivid mental pictures through sensory words—for example, using "dawn's first ray" to evoke renewed hope rather than stating hope abstractly.</p>
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '20px', color: 'var(--text-main)', marginBottom: '8px' }}>2. How does a Ghazal differ from a regular poem?</h3>
                        <p>A Ghazal follows strict couplet structure (<em>sher</em>) governed by repeating refrains (<em>radif</em>) and rhymes (<em>kafiya</em>), whereas free-verse or metrical poems follow continuous stanzaic or narrative structure.</p>
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '20px', color: 'var(--text-main)', marginBottom: '8px' }}>3. Who are notable women poets in Nepali literature?</h3>
                        <p>Parijat (Bishnu Kumari Waiba), Toya Gurung, Kunta Sharma, Banira Giri, and Benju Sharma are celebrated trailblazers in modern Nepali poetry.</p>
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '20px', color: 'var(--text-main)', marginBottom: '8px' }}>4. Where can I read original Nepali poems with English translations?</h3>
                        <p>Right here on Sahitya Sanskriti Hub—visit our <Link to="/poems" style={{ color: 'var(--primary-maroon)', textDecoration: 'underline' }}>Poetry Archive</Link> to read poems by Dr. Tilak Sarmah alongside full English verse translations and literary commentary.</p>
                    </div>
                </section>

                <section style={{ marginTop: '40px', padding: '24px', background: 'var(--bg-paper)', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)' }}>
                    <h3 style={{ fontSize: '22px', marginBottom: '16px' }}>Continue Exploring</h3>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li style={{ marginBottom: '12px' }}>
                            <Link to="/poems" style={{ color: 'var(--primary-maroon)', textDecoration: 'underline', fontWeight: 600 }}>
                                Browse Dr. Tilak Sarmah's Poetry Collection &rarr;
                            </Link>
                        </li>
                        <li style={{ marginBottom: '12px' }}>
                            <Link to="/nepali-kavita-arth" style={{ color: 'var(--primary-maroon)', textDecoration: 'underline', fontWeight: 600 }}>
                                Poetry Analysis Guide (Sabda Shakti &amp; Alankar) &rarr;
                            </Link>
                        </li>
                        <li>
                            <Link to="/modern-nepali-kavita" style={{ color: 'var(--primary-maroon)', textDecoration: 'underline', fontWeight: 600 }}>
                                Modern Nepali Poetry Trends &rarr;
                            </Link>
                        </li>
                    </ul>
                </section>
            </article>
        </div>
    );
};

export default NepaliKavita;
