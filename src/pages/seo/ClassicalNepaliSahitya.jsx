import React from 'react';
import SEO from '../../components/SEO';
import { Link } from 'react-router-dom';

const ClassicalNepaliSahitya = () => {
    return (
        <div className="content-paper" style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
            <SEO
                title="Classical Nepali Literature (शास्त्रीय नेपाली साहित्य) | Heroic, Bhakti & Neo-Classical Eras"
                description="Explore the classical foundations of Nepali literature: Veer Dhara heroic ballads, Bhanubhakta's Bhakti Ramayana, Motiram Bhatta's Shringarik era, and Lekhnath Paudyal's Neo-Classicism."
                keywords="Classical Nepali Literature, Bhanubhakta Acharya, Motiram Bhatta, Lekhnath Paudyal, Madhav Ghimire"
                publishedTime="2026-02-17T00:00:00+05:30"
                article={true}
            />

            <header style={{ marginBottom: '40px', borderBottom: '1px solid #eee', paddingBottom: '20px' }}>
                <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '38px', color: 'var(--primary-maroon)', marginBottom: '16px' }}>
                    Classical Nepali Literature &amp; Its Enduring Legacy
                    <span style={{ display: 'block', fontSize: '20px', color: 'var(--text-muted)', marginTop: '8px', fontWeight: 500 }}>
                        शास्त्रीय नेपाली साहित्य र यसको महत्व
                    </span>
                </h1>
                <p style={{ fontSize: '18px', lineHeight: '1.75', color: 'var(--text-charcoal)' }}>
                    The classical foundation of Nepali literature grew out of heroic unification ballads and devotional hymns. Over nearly two centuries, classical poets standardized literary Nepali, adapted intricate Sanskrit meters, and laid the groundwork for modern expression.
                </p>
            </header>

            <article style={{ fontSize: '17px', lineHeight: '1.8', color: 'var(--text-charcoal)' }}>
                <section style={{ marginBottom: '28px' }}>
                    <h2>1. The Heroic Era (वीर धारा / Veer Dhara)</h2>
                    <p>
                        Emerging during the unification campaigns of the late eighteenth century, <em>Veer Rasa</em> poetry sought to inspire courage and steadfastness among soldiers and citizens. Landmark verses by <strong>Suwananda Das</strong> (<em>Prithvinarayan</em>) and <strong>Shaktivallabh Aryal</strong> celebrated Himalayan valor, blending early spoken Nepali with Sanskrit and Braj-influenced diction.
                    </p>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>2. The Devotional Era (भक्ति धारा / Bhakti Dhara)</h2>
                    <p>
                        As warfare gave way to spiritual reflection, poets turned inward toward devotion. <strong>Adikavi Bhanubhakta Acharya</strong> achieved a cultural revolution by translating the <em>Adhyatma Ramayana</em> into luminous, natural Nepali verse—bringing sacred storytelling into everyday homes. Alongside him, <strong>Basanta Sharma</strong> composed <em>Krishnacharitra</em>, enriching Krishna-devotional poetry.
                    </p>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>3. The Romantic-Aesthetic Era (शृङ्गारिक धारा)</h2>
                    <p>
                        With the arrival of <strong>Motiram Bhatta</strong> (1866–1896), Nepali letters entered the <em>Madhyamik Kaal</em> (Medieval/Secondary Era). Motiram championed romantic lyricism, introduced the Persian-inspired <em>Ghazal</em> into Nepali, founded literary publishing, and authored the first biography of Bhanubhakta—establishing modern Nepali literary criticism.
                    </p>
                </section>

                <section style={{ marginBottom: '28px' }}>
                    <h2>4. Neo-Classicism &amp; Metrical Perfection (नव्य-शास्त्रीयता)</h2>
                    <p>
                        In the early twentieth century, <strong>Kavishiromani Lekhnath Paudyal</strong>, <strong>Somnath Sigdel</strong>, and later <strong>Rashtrakavi Madhav Prasad Ghimire</strong> elevated classical Sanskrit meters to extraordinary elegance. Philosophical epics like Lekhnath's <em>Tarun Tapasi</em> and lyrical elegies like Ghimire's <em>Gauri</em> harmonized moral wisdom, nature imagery, and musical perfection.
                    </p>
                </section>

                <section style={{ marginTop: '40px', padding: '24px', background: 'var(--bg-paper)', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)' }}>
                    <h3 style={{ fontSize: '22px', marginBottom: '16px' }}>Related Pages</h3>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li style={{ marginBottom: '12px' }}>
                            <Link to="/nepali-sahitya" style={{ color: 'var(--primary-maroon)', textDecoration: 'underline', fontWeight: 600 }}>
                                Full History of Nepali Literature &rarr;
                            </Link>
                        </li>
                        <li style={{ marginBottom: '12px' }}>
                            <Link to="/modern-nepali-kavita" style={{ color: 'var(--primary-maroon)', textDecoration: 'underline', fontWeight: 600 }}>
                                Modern Nepali Poetry &amp; Trends &rarr;
                            </Link>
                        </li>
                    </ul>
                </section>
            </article>
        </div>
    );
};

export default ClassicalNepaliSahitya;
