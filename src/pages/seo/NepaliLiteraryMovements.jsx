import React from 'react';
import SEO from '../../components/SEO';
import { Link } from 'react-router-dom';

const NepaliLiteraryMovements = () => {
    return (
        <div className="content-paper" style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
            <SEO
                title="Nepali Literary Movements (साहित्यिक आन्दोलनहरू) | Jharrobad, Tesro Aayam & Ralfa"
                description="Discover the transformative literary movements of Nepali literature: Jharrobad, Tesro Aayam (Third Dimension), Ralfa Movement, Boot Polish Protest, and Sadak Kavita Kranti."
                keywords="Nepali Literary Movements, Jharrobad, Tesro Aayam, Ralfa Movement, Boot Polish Movement, Sadak Kavita Kranti"
                publishedTime="2026-02-17T00:00:00+05:30"
                article={true}
            />

            <header style={{ marginBottom: '40px', borderBottom: '1px solid #eee', paddingBottom: '20px' }}>
                <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '38px', color: 'var(--primary-maroon)', marginBottom: '16px' }}>
                    Major Nepali Literary Movements
                    <span style={{ display: 'block', fontSize: '20px', color: 'var(--text-muted)', marginTop: '8px', fontWeight: 500 }}>
                        नेपाली साहित्यका प्रमुख आन्दोलनहरू
                    </span>
                </h1>
                <p style={{ fontSize: '18px', lineHeight: '1.75', color: 'var(--text-charcoal)' }}>
                    Throughout the twentieth century, organized literary movements repeatedly reshaped Nepali language, style, and civic engagement—from linguistic purification in Banaras to street poetry revolutions.
                </p>
            </header>

            <article style={{ fontSize: '17px', lineHeight: '1.8', color: 'var(--text-charcoal)' }}>
                <section style={{ marginBottom: '28px' }}>
                    <h2>1. Jharrobad Movement (झर्रोवादी आन्दोलन — 1955 / 2012 BS)</h2>
                    <p>
                        <strong>Centers:</strong> Banaras &amp; Kathmandu • <strong>Pioneers:</strong> Balkrishna Pokharel, Taranath Sharma, Ballabhmani Dahal.<br />
                        <strong>Vision:</strong> Concerned that excessive borrowed Sanskrit and Hindi words were eclipsing natural Nepali idiom, <em>Jharrobad</em> championed authentic, idiomatic native vocabulary (<em>theth</em> Nepali), giving prose crisp vigor and everyday authenticity.
                    </p>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>2. Tesro Aayam / Third Dimension (तेस्रो आयाम — 1963 / 2020 BS)</h2>
                    <p>
                        <strong>Origin:</strong> Darjeeling • <strong>Founders:</strong> Indra Bahadur Rai, Bairagi Kainla, Ishwar Ballav (<em>I-Bai-I</em>).<br />
                        <strong>Vision:</strong> Arguing that existing writing possessed only "length and breadth" without philosophical depth, <em>Tesro Aayam</em> called for three-dimensional literature capturing whole human consciousness—marked by objective depth, mythic symbolism, and modernist rigor.
                    </p>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>3. Ralfa Movement (राल्फा आन्दोलन — 1966–67 / 2023–24 BS)</h2>
                    <p>
                        <strong>Key Figures:</strong> Parijat, Ramesh, Rayan, Manjul.<br />
                        <strong>Vision:</strong> An energetic cultural rebellion against rigid convention and social hierarchy, <em>Ralfa</em> blended existential questioning, folk music, and progressive activism—carrying songs of social awakening into villages and campuses.
                    </p>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>4. Boot Polish Movement (बूट पालिस आन्दोलन — 1974 / 2031 BS)</h2>
                    <p>
                        <strong>Context:</strong> Poets and writers gathered publicly on Kathmandu's New Road to polish shoes—a poignant symbolic protest highlighting how intellectuals struggled economically while upholding uncompromising artistic dignity and self-respect.
                    </p>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>5. Sadak Kavita Kranti / Street Poetry Revolution (1979 / 2036 BS)</h2>
                    <p>
                        <strong>Vision:</strong> Bringing poetry out of closed salons onto public squares, writers recited bold verses calling for democratic freedom and civic voice directly before everyday crowds.
                    </p>
                </section>

                <section style={{ marginTop: '40px', padding: '24px', background: 'var(--bg-paper)', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)' }}>
                    <h3 style={{ fontSize: '22px', marginBottom: '16px' }}>Explore Further</h3>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li style={{ marginBottom: '12px' }}>
                            <Link to="/modern-nepali-kavita" style={{ color: 'var(--primary-maroon)', textDecoration: 'underline', fontWeight: 600 }}>
                                Modern Nepali Poetry &rarr;
                            </Link>
                        </li>
                        <li style={{ marginBottom: '12px' }}>
                            <Link to="/nepali-sahitya" style={{ color: 'var(--primary-maroon)', textDecoration: 'underline', fontWeight: 600 }}>
                                Complete History of Nepali Literature &rarr;
                            </Link>
                        </li>
                    </ul>
                </section>
            </article>
        </div>
    );
};

export default NepaliLiteraryMovements;
