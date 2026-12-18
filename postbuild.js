import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Import dynamic content for SEO generation
import { articles } from './src/data/articles.js';
import { poems } from './src/data/poems.js';
import { stories } from './src/data/stories.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DIST_DIR = path.join(__dirname, 'dist');
const DOMAIN = 'https://sahityasanskriti.online';

// Clean, verified SEO configuration for core pillar routes
const SEO_CONFIG = {
    '/': {
        title: 'Sahitya Sanskriti Hub | Literature, Culture & Research by Dr. Tilak Sarmah',
        description: 'Official bilingual literary and cultural portal by Dr. Tilak Sarmah featuring English-Nepali essays, poetry with translations and commentary, short stories, memorial tributes, and academic research on Himalayan and Assamese heritage.',
        keywords: 'Sahitya Sanskriti Hub, Dr. Tilak Sarmah, Nepali Literature, Assamese Culture, Poetry Translations, Research',
        bodyHtml: `
            <main style="max-width:900px;margin:40px auto;padding:24px;font-family:sans-serif;line-height:1.75;">
                <h1>Welcome to Sahitya Sanskriti Hub</h1>
                <p>A curated bilingual sanctuary for poetry, cultural essays, short stories, memorial biographies, and academic research rooted in Himalayan and Assamese heritage, authored and curated by <strong>Dr. Tilak Sarmah</strong>.</p>
                <h2>Featured Articles &amp; Essays</h2>
                <ul>
                    ${articles.map(a => `<li><a href="${a.link || `/article/${a.id}`}">${a.title}</a> — ${a.englishSummary || a.excerpt || ''}</li>`).join('')}
                </ul>
                <h2>Poetry Collection with English Translations &amp; Commentary</h2>
                <ul>
                    ${poems.map(p => `<li><a href="/poem/${p.id}">${p.title}</a> — ${p.englishSummary || ''}</li>`).join('')}
                </ul>
                <h2>Short Stories &amp; Literary Reflections</h2>
                <ul>
                    ${stories.map(s => `<li><a href="/story/${s.id}">${s.title}</a> — ${s.englishSummary || ''}</li>`).join('')}
                </ul>
                <h2>Research, Memorial Tributes &amp; Guides</h2>
                <ul>
                    <li><a href="/research/nepali-contribution-assam">Contribution of Nepali Community to the Assamese Society and Culture</a></li>
                    <li><a href="/shradhanjali">Shradhanjali Memorial Tributes (Zubeen Garg, Padma Shri Geeta Upadhyay, Yadumani Sharma, Dev Sharma Chapagai)</a></li>
                    <li><a href="/zubeen-garg">Zubeen Garg Biography &amp; Cultural Legacy</a></li>
                    <li><a href="/nepali-sahitya">History &amp; Evolution of Nepali Literature</a></li>
                    <li><a href="/about">About Sahitya Sanskriti Hub</a> | <a href="/privacy">Privacy Policy</a> | <a href="/contact">Contact Us</a></li>
                </ul>
            </main>`
    },
    '/nepali-sahitya': {
        title: 'History & Evolution of Nepali Literature | Sahitya Sanskriti Hub',
        description: 'Comprehensive guide to the historical eras, classical and modern trends, major genres, and diaspora contributions of Nepali literature.',
        keywords: 'Nepali Literature, History of Nepali Sahitya, Bhanubhakta, Laxmi Prasad Devkota, Modern Nepali Literature',
        schema: {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "History & Evolution of Nepali Literature",
            "description": "Comprehensive guide to the historical eras and modern trends of Nepali literature.",
            "author": { "@type": "Person", "name": "Dr. Tilak Sarmah" }
        }
    },
    '/nepali-kavita': {
        title: 'Nepali Poetry Collection & Guide | Classical & Modern Verse | Sahitya Sanskriti Hub',
        description: 'Explore Nepali metrical poetry, prose poetry, experimental movements, Ghazals, and original bilingual poems with literary analysis.',
        keywords: 'Nepali Poetry, Nepali Kavita, Metrical Poetry, Free Verse, Dr. Tilak Sarmah Poems'
    },
    '/nepali-kavita-arth': {
        title: 'How to Analyze Nepali Poetry | Sabda Shakti, Rasa & Alankar Guide',
        description: 'Academic guide to interpreting Nepali poetry using Sabda Shakti, Rasa, Alankar, and Saprasanga Vyakhya.',
        keywords: 'Poetry Analysis, Poem Meaning, Sabda Shakti, Rasa and Alankar, Literary Criticism'
    },
    '/culture': {
        title: 'Nepali & Himalayan Culture, Festivals & Folk Heritage | Sahitya Sanskriti Hub',
        description: 'Exploring festivals, folk instruments, attire, and living cultural traditions across the Himalayas and Northeast India.',
        keywords: 'Nepali Culture, Himalayan Heritage, Folk Music, Assam Gorkha Culture, Festivals'
    },
    '/author/dr-tilak-sarmah': {
        title: 'Dr. Tilak Sarmah | Scholar, Poet & Cultural Historian | Sahitya Sanskriti Hub',
        description: 'Official literary portfolio of scholar, poet, and educator Dr. Tilak Sarmah—featuring his essays, poetry, translations, and academic research.',
        keywords: 'Dr. Tilak Sarmah, Nepali Literature Author, Assamese Culture Scholar, Jamugurihat',
        schema: {
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Dr. Tilak Sarmah",
            "jobTitle": "Scholar & Author",
            "url": "https://sahityasanskriti.online/author/dr-tilak-sarmah"
        }
    },
    '/shradhanjali': {
        title: 'Shradhanjali: Memorial Tributes & Biographies | Sahitya Sanskriti Hub',
        description: 'Bilingual memorial tributes honoring luminaries in Indian music, literature, education, and social service.',
        keywords: 'Shradhanjali, Memorial Tributes, Zubeen Garg, Geeta Upadhyay, Yadumani Sharma, Dev Sharma Chapagai'
    },
    '/shradhanjali/zubeen-garg': {
        title: 'One Year Without You — Zubeen Garg Tribute (1972–2025) | Sahitya Sanskriti',
        description: 'First anniversary tribute by Dr. Tilak Sarmah celebrating Zubeen Garg’s 38,000+ songs across 40+ languages, awards, and humanitarian legacy.',
        keywords: 'Zubeen Garg, Zubeen Garg Tribute, Barshadin Timi Bi, Assamese Music, Ya Ali',
        image: '/zubeen_varshadin.jpg'
    },
    '/shradhanjali/geeta-upadhyay': {
        title: 'Padma Shri Geeta Upadhyay — Bridge Between Assamese & Nepali Literature',
        description: 'Memorial biography honoring Sahitya Akademi and Padma Shri awardee Geeta Upadhyay (1939–2026), educator and translator of Anne Frank’s Diary.',
        image: '/aaa.jpeg'
    },
    '/shradhanjali/yadumani-sharma': {
        title: 'Tribute to Yadumani Sharma — Folk Singer & AIR Artist | Sahitya Sanskriti',
        description: 'Memorial tribute celebrating the folk music, All India Radio Guwahati legacy, and personal memories of Yadumani Sharma.'
    },
    '/shradhanjali/dev-sharma-chapagai': {
        title: 'Tribute to Dev Sharma Chapagai — Ideal Educator & Social Servant',
        description: 'Memorial tribute honoring Kriti Shikshak Dev Sharma Chapagai (1941–2022) and his forty years of teaching service.'
    },
    '/about': {
        title: 'About Sahitya Sanskriti Hub | Mission, Editorial Vision & Literary Archive',
        description: 'Learn about Sahitya Sanskriti Hub, our bilingual mission to preserve Himalayan and Assamese literature, and our editorial team.'
    },
    '/privacy': {
        title: 'Privacy Policy | Sahitya Sanskriti Hub',
        description: 'Privacy policy, cookie disclosures, Google AdSense advertising disclosures, and reader data protections.'
    },
    '/terms': {
        title: 'Terms of Service | Sahitya Sanskriti Hub',
        description: 'Terms of use, intellectual property rights, and editorial guidelines for Sahitya Sanskriti Hub.'
    },
    '/contact': {
        title: 'Contact Us | Sahitya Sanskriti Hub',
        description: 'Get in touch with the editorial team at Sahitya Sanskriti Hub for submissions, feedback, or inquiries.'
    },
    '/zubeen-garg': {
        title: 'Zubeen Garg: Biography, Musical Journey & Cultural Legacy | Sahitya Sanskriti',
        description: 'Bilingual biography tracing Zubeen Garg’s early life in Meghalaya and Assam, education, literary roots, and unforgettable musical legacy.',
        image: '/images/zubeen_epic.png'
    },
    '/research/nepali-contribution-assam': {
        title: 'Contribution of Nepali Community to the Assamese Society and Culture | Research',
        description: 'Peer-reviewed research paper by Tilak Sarmah and Khagen Sarma exploring the history, literature, freedom struggle, and cultural contributions of the Nepali community in Assam.'
    },
    '/study/art-of-writing': {
        title: 'The Art of Literary Writing | Study Material | Sahitya Sanskriti Hub',
        description: 'Comprehensive study guide on literary craft, poetic expression, essay structure, and critical writing.'
    },
    '/en/nepali-literature': {
        title: 'Nepali Literature & Poetry: An Overview | Dr. Tilak Sarmah',
        description: 'Explore the history of Nepali literature, poetry analysis, and Himalayan cultural heritage in English.'
    },
    '/hi/nepali-sahitya': {
        title: 'नेपाली साहित्य और कविता | Dr. Tilak Sarmah',
        description: 'नेपाली साहित्य और संस्कृति का विस्तृत परिचय। आधुनिक नेपाली कविता का अर्थ और डॉ. तिलक सरमाह की रचनाओं का विश्लेषण।'
    }
};

const cleanExcerpt = (html, maxLength = 160) => {
    if (!html) return '';
    let text = html.replace(/<[^>]+>/g, '').trim().replace(/\s+/g, ' ');
    if (text.length > maxLength) {
        text = text.substring(0, maxLength) + '...';
    }
    return text;
};

async function injectSEO() {
    if (!fs.existsSync(DIST_DIR)) {
        console.error("DIST directory not found. Run 'npm run build' first.");
        process.exit(1);
    }

    const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf-8');
    const allUrlsForSitemap = [];

    const writeFile = (route, config) => {
        allUrlsForSitemap.push(route);

        const routeDir = path.join(DIST_DIR, route.substring(1));
        fs.mkdirSync(routeDir, { recursive: true });

        let html = template;

        // 1. Replace Title
        if (config.title) {
            html = html.replace(/<title>.*?<\/title>/, `<title>${config.title}</title>`);
        }

        // 2. Replace Description
        const cleanDesc = config.description ? config.description.replace(/"/g, '&quot;') : '';
        if (cleanDesc) {
            if (html.includes('<meta name="description"')) {
                html = html.replace(/<meta name="description" content=".*?"/, `<meta name="description" content="${cleanDesc}"`);
            } else {
                html = html.replace('</head>', `<meta name="description" content="${cleanDesc}">\n</head>`);
            }
        }

        // Open Graph tags
        if (config.title) html = html.replace('</head>', `<meta property="og:title" content="${config.title}">\n</head>`);
        if (cleanDesc) html = html.replace('</head>', `<meta property="og:description" content="${cleanDesc}">\n</head>`);
        if (config.image) html = html.replace('</head>', `<meta property="og:image" content="${config.image}">\n</head>`);

        // 3. Inject JSON-LD Schema
        if (config.schema) {
            const schemaScript = `<script type="application/ld+json">${JSON.stringify(config.schema)}</script>`;
            html = html.replace('</head>', `${schemaScript}\n</head>`);
        }

        // 4. Inject Canonical Tag
        const canonicalTag = `<link rel="canonical" href="${DOMAIN}${route}" />`;
        html = html.replace('</head>', `${canonicalTag}\n</head>`);

        // 5. Inject pre-rendered semantic fallback inside #root for crawlers (React replaces #root on mount)
        const fallbackBody = config.bodyHtml || `
            <main style="max-width:800px;margin:40px auto;padding:24px;font-family:sans-serif;line-height:1.7;">
                <h1>${config.title || 'Sahitya Sanskriti Hub'}</h1>
                <p>${cleanDesc}</p>
                <p>Published by <strong>Sahitya Sanskriti Hub</strong> — an English-primary bilingual literary, cultural, and academic research archive curated by <strong>Dr. Tilak Sarmah</strong> (Tyagbir Hem Baruah College, Jamugurihat, Assam). Explore full essays, translated poetry with literary commentary, short stories, memorial biographies, and peer-reviewed studies bridging Himalayan and Assamese traditions.</p>
                <nav aria-label="Quick links">
                    <a href="/">Home</a> | <a href="/articles">Articles</a> | <a href="/poems">Poems</a> | <a href="/stories">Stories</a> | <a href="/research/nepali-contribution-assam">Research Paper</a> | <a href="/shradhanjali">Shradhanjali Tributes</a> | <a href="/about">About</a> | <a href="/privacy">Privacy Policy</a> | <a href="/contact">Contact</a>
                </nav>
            </main>`;
        html = html.replace('<div id="root"></div>', `<div id="root">${fallbackBody}</div>`);

        fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8');
    };

    console.log("Generating static SEO pages...");

    // 1. Static Pillar Pages
    for (const [route, config] of Object.entries(SEO_CONFIG)) {
        writeFile(route, config);
    }

    // 2. Articles (pre-render primary English edition matching ArticleDetail default view)
    articles.forEach(article => {
        const desc = article.englishSummary || article.excerpt || cleanExcerpt(article.content);
        writeFile(`/article/${article.id}`, {
            title: `${article.title} | Sahitya Sanskriti`,
            description: desc,
            image: article.image,
            bodyHtml: `<main style="max-width:800px;margin:40px auto;padding:24px;line-height:1.7;"><h1>${article.title}</h1><p><strong>Author:</strong> ${article.author || 'Dr. Tilak Sarmah'} | ${article.date || ''}</p>${article.englishContent || (article.englishSummary ? `<p>${article.englishSummary}</p>` : '')}</main>`,
            schema: {
                "@context": "https://schema.org",
                "@type": "Article",
                "headline": article.title,
                "author": { "@type": "Person", "name": article.author || "Dr. Tilak Sarmah" },
                "datePublished": article.date
            }
        });
    });

    // 3. Poems
    poems.forEach(poem => {
        const desc = poem.englishSummary || poem.excerpt || cleanExcerpt(poem.content);
        writeFile(`/poem/${poem.id}`, {
            title: `${poem.title} | Nepali Poetry with English Translation | Sahitya Sanskriti`,
            description: desc,
            bodyHtml: `<main style="max-width:800px;margin:40px auto;padding:24px;line-height:1.7;"><h1>${poem.title}</h1><p><strong>Author:</strong> ${poem.author || 'Dr. Tilak Sarmah'}</p>${poem.englishSummary ? `<p>${poem.englishSummary}</p>` : ''}${poem.englishTranslation ? `<section><h2>English Verse Translation</h2>${poem.englishTranslation}</section>` : ''}${poem.englishCommentary ? `<section><h2>Literary Analysis &amp; Commentary</h2>${poem.englishCommentary}</section>` : ''}<section><h2>Original Nepali Poem</h2>${poem.excerpt || ''}</section></main>`,
            schema: {
                "@context": "https://schema.org",
                "@type": "CreativeWork",
                "headline": poem.title,
                "author": { "@type": "Person", "name": poem.author || "Dr. Tilak Sarmah" }
            }
        });
    });

    // 4. Stories (pre-render primary English edition matching StoryDetail default view)
    stories.forEach(story => {
        const desc = story.englishSummary || story.excerpt || cleanExcerpt(story.content);
        writeFile(`/story/${story.id}`, {
            title: `${story.title} | Story & English Translation | Sahitya Sanskriti`,
            description: desc,
            bodyHtml: `<main style="max-width:800px;margin:40px auto;padding:24px;line-height:1.7;"><h1>${story.title}</h1><p><strong>Author:</strong> ${story.author || 'Dr. Tilak Sarmah'}</p>${story.englishContent || (story.englishSummary ? `<p>${story.englishSummary}</p>` : '')}</main>`,
            schema: {
                "@context": "https://schema.org",
                "@type": "CreativeWork",
                "headline": story.title,
                "author": { "@type": "Person", "name": story.author || "Dr. Tilak Sarmah" }
            }
        });
    });

    // 5. Build High-Quality Authentic Sitemap
    const baseRoutes = ['/', '/poems', '/articles', '/stories', '/research', '/study', '/shradhanjali'];
    baseRoutes.forEach(r => allUrlsForSitemap.push(r));

    const uniqueUrls = [...new Set(allUrlsForSitemap)];
    console.log(`Generated authentic sitemap with ${uniqueUrls.length} high-quality URLs.`);

    const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniqueUrls.map(url => `  <url>\n    <loc>${DOMAIN}${url}</loc>\n    <changefreq>${url === '/' ? 'daily' : 'weekly'}</changefreq>\n    <priority>${url === '/' ? '1.0' : (url.startsWith('/shradhanjali') || url.startsWith('/article') ? '0.9' : '0.8')}</priority>\n  </url>`).join('\n')}
</urlset>`;

    const robotsTxt = `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /analytics\nDisallow: /troll\nDisallow: /profile\nDisallow: /explore/\n\nSitemap: ${DOMAIN}/sitemap.xml\n`;
    fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapContent, 'utf-8');
    fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf-8');

    // Also update public copies
    fs.writeFileSync(path.join(__dirname, 'public', 'sitemap.xml'), sitemapContent, 'utf-8');
    fs.writeFileSync(path.join(__dirname, 'public', 'robots.txt'), robotsTxt, 'utf-8');

    console.log("Clean sitemap.xml and robots.txt ready.");
}

injectSEO();
