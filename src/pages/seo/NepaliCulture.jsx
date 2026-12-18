import React from 'react';
import SEO from '../../components/SEO';
import { Link } from 'react-router-dom';
import SummaryBox from '../../components/SummaryBox';

const NepaliCulture = () => {
    return (
        <div className="content-paper" style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
            <SEO
                title="Nepali & Himalayan Culture (नेपाली संस्कृति) | Festivals, Folk Music & Heritage"
                description="Explore the rich heritage of Nepali and Gorkha culture—major festivals like Dashain, Tihar, Chhath, and Lhosar, folk instruments, traditional attire, and cultural preservation."
                keywords="Nepali Culture, Himalayan Heritage, Dashain, Tihar, Folk Music, Traditional Dress, Gorkha Culture"
                publishedTime="2026-02-17T00:00:00+05:30"
                article={true}
            />

            <header style={{ marginBottom: '40px', borderBottom: '1px solid #eee', paddingBottom: '20px' }}>
                <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '38px', color: 'var(--primary-maroon)', marginBottom: '16px' }}>
                    Nepali &amp; Himalayan Culture: Traditions &amp; Identity
                    <span style={{ display: 'block', fontSize: '20px', color: 'var(--text-muted)', marginTop: '8px', fontWeight: 500 }}>
                        नेपाली संस्कृति: परम्परा र पहिचान
                    </span>
                </h1>

                <SummaryBox
                    title="What Defines Culture?"
                    definition="Culture encompasses a community's shared way of life—its festivals, music, cuisine, attire, moral values, and ancestral wisdom. Nepali culture exemplifies harmony amidst extraordinary diversity."
                    takeaway="Preserving folk traditions alongside modern scientific thinking ensures future generations inherit both identity and openness."
                />

                <p style={{ fontSize: '18px', lineHeight: '1.75', color: 'var(--text-charcoal)' }}>
                    Across the Himalayas, Eastern India, and global communities, Nepali cultural life thrives through multi-ethnic diversity, deep ecological reverence, and joyous seasonal celebrations.
                </p>
            </header>

            <article style={{ fontSize: '17px', lineHeight: '1.8', color: 'var(--text-charcoal)' }}>
                <section style={{ marginBottom: '28px' }}>
                    <h2>1. Unity in Diversity Across Regions</h2>
                    <p>
                        From high Himalayan valleys to mid-hills, fertile plains, and Assam's riverbanks, communities maintain distinct regional customs, dialects, and culinary traditions while sharing mutual respect and neighborhood solidarity—captured in the ethos <em>Vasudhaiva Kutumbakam</em> ("the world is one family").
                    </p>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>2. Major Seasonal Festivals</h2>
                    <ul>
                        <li><strong>Dashain (Vijaya Dashami):</strong> A grand fifteen-day celebration of truth triumphing over falsehood, elders' blessings (<em>Tika</em> and <em>Jamara</em>), and family reunions.</li>
                        <li><strong>Tihar (Deepawali):</strong> The luminous Festival of Lights honoring nature's messengers—crows, dogs, cows, oxen—alongside <em>Bhai Tika</em> celebrating sibling bonds and joyful <em>Deusi-Bhailo</em> songs.</li>
                        <li><strong>Chhath &amp; Maghe Sankranti:</strong> Reverent worship of the Sun God and sacred rivers along with traditional delicacies like <em>Sel Roti</em>, sesame sweets, and root tubers.</li>
                        <li><strong>Lhosar &amp; Teej:</strong> Vibrant New Year festivals celebrated by Gurung, Tamang, and Sherpa communities, alongside women's <em>Teej</em> gatherings filled with <em>Sangini</em> folk song and dance.</li>
                    </ul>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>3. Folk Music, Instruments &amp; Dance</h2>
                    <p>
                        Folk melodies preserve the scent of the soil. Traditions such as <em>Palam</em> (Limbu), <em>Sakela</em> (Rai), <em>Deuda</em> (Far-West), <em>Selos</em> (Tamang), and <em>Maruni</em> carry generations of oral storytelling. During weddings and auspicious celebrations, the resonant <strong>Naumati Baja</strong> and <strong>Panche Baja</strong> ensembles fill valleys with joy.
                    </p>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>4. Language, Attire &amp; Material Heritage</h2>
                    <p>
                        Traditional attire such as <em>Daura-Suruwal</em> with the woven <em>Dhaka Topi</em> and <em>Gunyu-Cholo</em> reflect craftsmanship adapted to mountain climates, while ancestral household tools and ceremonial emblems like the <em>Khukuri</em> symbolize self-reliance and courage. Alongside Nepali as a shared bridge language, Maithili, Newari, Bhojpuri, Tamang, Limbu, and dozens of mother tongues form a priceless linguistic mosaic.
                    </p>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>5. Tradition Meets Modernity</h2>
                    <p>
                        While rapid urbanization challenges traditional crafts and oral folklore, a new cultural renaissance—spanning digital archives, museums, and bilingual literary portals—helps young generations embrace scientific progress without losing touch with their roots.
                    </p>
                </section>

                <section style={{ marginTop: '48px', paddingTop: '32px', borderTop: '2px solid var(--accent-gold)' }}>
                    <h2 style={{ marginBottom: '24px' }}>Frequently Asked Questions (FAQ)</h2>

                    <div style={{ marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '20px', color: 'var(--text-main)', marginBottom: '8px' }}>1. Why is Nepal often called the land of festivals?</h3>
                        <p>Because diverse ethnic, regional, and spiritual communities celebrate more than fifty vibrant festivals throughout the lunar calendar year.</p>
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '20px', color: 'var(--text-main)', marginBottom: '8px' }}>2. What is the meaning of 'Vasudhaiva Kutumbakam'?</h3>
                        <p>This Sanskrit maxim means "the whole world is one family"—reflecting the inclusive hospitality and community warmth central to Himalayan culture.</p>
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '20px', color: 'var(--text-main)', marginBottom: '8px' }}>3. How can younger generations preserve folk culture?</h3>
                        <p>By learning regional songs and stories, documenting elders' oral histories, supporting traditional artisans, and reading bilingual literature.</p>
                    </div>
                </section>

                <section style={{ marginTop: '40px', padding: '24px', background: 'var(--bg-paper)', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)' }}>
                    <h3 style={{ fontSize: '22px', marginBottom: '16px' }}>Related Reading</h3>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li style={{ marginBottom: '12px' }}>
                            <Link to="/article/gorkhali-hathatiyar" style={{ color: 'var(--primary-maroon)', textDecoration: 'underline', fontWeight: 600 }}>
                                Traditional Gorkhali Weapons &amp; Material Heritage &rarr;
                            </Link>
                        </li>
                        <li style={{ marginBottom: '12px' }}>
                            <Link to="/nepali-sahitya" style={{ color: 'var(--primary-maroon)', textDecoration: 'underline', fontWeight: 600 }}>
                                History of Nepali Literature &rarr;
                            </Link>
                        </li>
                        <li>
                            <Link to="/articles" style={{ color: 'var(--primary-maroon)', textDecoration: 'underline', fontWeight: 600 }}>
                                Cultural Essays by Dr. Tilak Sarmah &rarr;
                            </Link>
                        </li>
                    </ul>
                </section>
            </article>
        </div>
    );
};

export default NepaliCulture;
