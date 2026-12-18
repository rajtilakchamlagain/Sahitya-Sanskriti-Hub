import React from 'react';
import SEO from '../../components/SEO';
import { Link } from 'react-router-dom';

const NepaliPoetsOverview = () => {
    const poets = [
        {
            name: "1. Bhanubhakta Acharya (1814–1868)",
            nepali: "भानुभक्त आचार्य",
            title: "Adikavi (First Poet)",
            highlights: "Translated the Ramayana into clear, melodic Nepali; unified everyday spoken language across Himalayan communities.",
            works: "Ramayana, Badhushiksha, Bhaktamala"
        },
        {
            name: "2. Laxmi Prasad Devkota (1909–1959)",
            nepali: "लक्ष्मीप्रसाद देवकोटा",
            title: "Mahakavi (Great Poet)",
            highlights: "Pioneer of Nepali romanticism and humanism, celebrated for unmatched spontaneity and philosophical depth.",
            works: "Muna Madan, Shakuntal, Sulochana, Pagal"
        },
        {
            name: "3. Lekhnath Paudyal (1885–1966)",
            nepali: "लेखनाथ पौड्याल",
            title: "Kavishiromani (Crown Jewel of Poets)",
            highlights: "Master of classical Sanskrit meters, refined diction, moral reflection, and vivid nature descriptions.",
            works: "Tarun Tapasi, Rituvichar, Buddhi Binod"
        },
        {
            name: "4. Parijat / Bishnu Kumari Waiba (1937–1993)",
            nepali: "पारिजात",
            title: "Trailblazing Novelist & Poet",
            highlights: "Born in Darjeeling; explored existentialism, alienation, and progressive social struggle with unflinching honesty.",
            works: "Shirishko Phool (Blue Mimosa), Manushi"
        },
        {
            name: "5. Madhav Prasad Ghimire (1919–2020)",
            nepali: "माधवप्रसाद घिमिरे",
            title: "Rashtrakavi (National Poet)",
            highlights: "Celebrated for lyrical folk-infused meters, nature reverence, patriotism, and timeless elegiac grace.",
            works: "Gauri, Malati Mangale, Rashtranirmata"
        },
        {
            name: "6. Gopal Prasad Rimal (1918–1973)",
            nepali: "गोपालप्रसाद रिमाल",
            title: "Pioneer of Free Verse",
            highlights: "Broke classical metrical boundaries to introduce modern prose poetry and fearless calls for social awakening.",
            works: "Aamako Sapana, Masan"
        }
    ];

    return (
        <div className="content-paper" style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
            <SEO
                title="Famous Nepali Poets & Pioneers | Biography & Major Works"
                description="Biographical profiles and landmark works of towering Nepali poets including Bhanubhakta Acharya, Laxmi Prasad Devkota, Lekhnath Paudyal, Parijat, Madhav Ghimire, and Gopal Prasad Rimal."
                keywords="Famous Nepali Poets, Bhanubhakta Acharya, Laxmi Prasad Devkota, Parijat, Madhav Ghimire, Nepali Literature"
                publishedTime="2026-02-17T00:00:00+05:30"
                article={true}
            />

            <header style={{ marginBottom: '40px', borderBottom: '1px solid #eee', paddingBottom: '20px' }}>
                <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '38px', color: 'var(--primary-maroon)', marginBottom: '16px' }}>
                    Luminaries of Nepali Literature
                    <span style={{ display: 'block', fontSize: '20px', color: 'var(--text-muted)', marginTop: '8px', fontWeight: 500 }}>
                        नेपाली साहित्यका नक्षत्रहरू (प्रमुख कवि)
                    </span>
                </h1>
                <p style={{ fontSize: '18px', lineHeight: '1.75', color: 'var(--text-charcoal)' }}>
                    An overview of the visionary poets and writers who transformed Nepali language, awakened social conscience, and shaped Himalayan literary identity across generations.
                </p>
            </header>

            <article style={{ fontSize: '16px', lineHeight: '1.75', color: 'var(--text-charcoal)' }}>
                <div className="poet-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                    {poets.map((poet) => (
                        <div key={poet.name} className="poetry-card" style={{ padding: '24px' }}>
                            <h2 style={{ color: 'var(--primary-maroon)', fontSize: '20px', marginBottom: '4px' }}>{poet.name}</h2>
                            <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '12px' }}>{poet.nepali} • <em>{poet.title}</em></p>
                            <p style={{ marginBottom: '10px' }}>{poet.highlights}</p>
                            <p style={{ margin: 0 }}><strong>Notable Works:</strong> {poet.works}</p>
                        </div>
                    ))}
                </div>

                <section style={{ marginTop: '40px', padding: '24px', background: 'var(--bg-paper)', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)' }}>
                    <h3 style={{ fontSize: '22px', marginBottom: '16px' }}>Related Pages</h3>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li style={{ marginBottom: '12px' }}>
                            <Link to="/nepali-kavita" style={{ color: 'var(--primary-maroon)', textDecoration: 'underline', fontWeight: 600 }}>
                                Nepali Poetry Archive &amp; Trends &rarr;
                            </Link>
                        </li>
                        <li style={{ marginBottom: '12px' }}>
                            <Link to="/modern-nepali-kavita" style={{ color: 'var(--primary-maroon)', textDecoration: 'underline', fontWeight: 600 }}>
                                Modern Nepali Poetry &rarr;
                            </Link>
                        </li>
                    </ul>
                </section>
            </article>
        </div>
    );
};

export default NepaliPoetsOverview;
