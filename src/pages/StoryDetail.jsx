import { ArrowLeft, PlayCircle, Heart, Bookmark, Share2, Type } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { stories } from '../data/stories';
import { useEffect, useRef, useState } from 'react';
import LikeButton from '../components/LikeButton';
import CommentSection from '../components/CommentSection';
import SocialShare from '../components/SocialShare';
import PremiumShareCard from '../components/PremiumShareCard';
import ContentContext from '../components/ContentContext';
import RetentionLoop from '../components/RetentionLoop';
import ReadingProgressBar from '../components/ReadingProgressBar'; // New Component
import BackButton from '../components/BackButton';
import EnglishSummaryCard from '../components/EnglishSummaryCard';

const StoryDetail = () => {
    const { id } = useParams();
    const shareCardRef = useRef(null);
    const [readingMode, setReadingMode] = useState('english');
    const story = stories.find(s => s.id === parseInt(id));

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!story) {
        return <div style={{ padding: '40px', textAlign: 'center' }}>Story not found.</div>;
    }

    return (
        <div style={{ paddingBottom: '80px', backgroundColor: 'var(--bg-paper)' }}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "Article",
                    "headline": story.title,
                    "description": story.englishSummary || story.content.substring(0, 150),
                    "author": {
                        "@type": "Person",
                        "name": story.author,
                        "url": "https://sahityasanskriti.online/about"
                    },
                    "publisher": {
                        "@type": "Organization",
                        "name": "SahityaSanskritiHub",
                        "logo": {
                            "@type": "ImageObject",
                            "url": "https://sahityasanskriti.online/logo.png"
                        }
                    },
                    "mainEntityOfPage": `https://sahityasanskriti.online/story/${story.id}`
                })
            }} />
            <ReadingProgressBar /> {/* Reading Progress Bar */}
            {/* Premium Header Image with Blurred Background */}
            <div style={{ position: 'relative', height: '400px', width: '100%', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#0a0a0a' }}>
                {/* Blurred Background */}
                <div style={{
                    position: 'absolute',
                    top: '-20px', left: '-20px', right: '-20px', bottom: '-20px',
                    backgroundImage: `url(${story.img})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'blur(15px) brightness(0.3)',
                    zIndex: 0
                }} />
                
                {/* Main Image */}
                <img
                    src={story.img}
                    alt="Story Cover"
                    style={{ maxHeight: '90%', maxWidth: '90%', objectFit: 'contain', position: 'relative', zIndex: 1, borderRadius: '8px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}
                />

                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '150px',
                    background: 'linear-gradient(to bottom, transparent, var(--bg-paper))',
                    zIndex: 2
                }} />

                {/* Back Button */}
                <BackButton />
            </div>

            <div className="container" style={{ marginTop: '-40px', position: 'relative', zIndex: 1, boxShadow: 'none' }}>

                {/* Audio Player Bar */}
                <div style={{
                    backgroundColor: 'var(--bg-paper-dark)',
                    borderRadius: '12px',
                    padding: '12px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '24px',
                    boxShadow: 'var(--shadow-card)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <PlayCircle size={32} fill="var(--primary-maroon)" color="white" />
                        <div>
                            <span style={{ fontSize: '12px', display: 'block', fontWeight: 600 }}>Listen to Story</span>
                            <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{story.audioDuration} • By {story.author}</span>
                        </div>
                    </div>
                </div>

                {/* Title & Meta */}
                <h1 style={{ fontSize: '30px', marginBottom: '8px', lineHeight: 1.2, color: 'var(--primary-maroon)' }}>
                    {story.title}
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
                    <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#ddd', overflow: 'hidden' }}>
                        <img src={`https://ui-avatars.com/api/?name=${story.author}&background=random`} alt="Author" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{story.author}</span>
                    <span style={{ margin: '0 4px', color: '#ccc' }}>•</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{story.readTime}</span>
                </div>

                {story.englishContent ? (
                    <>
                        {/* Language Edition Switcher */}
                        <div style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '8px',
                            marginBottom: '24px',
                            padding: '6px',
                            backgroundColor: 'rgba(139, 0, 0, 0.04)',
                            borderRadius: '12px',
                            border: '1px solid rgba(139, 0, 0, 0.1)',
                            width: 'fit-content'
                        }}>
                            {[
                                { id: 'english', label: 'English Edition' },
                                { id: 'nepali', label: 'मूल नेपाली कथा (Nepali)' },
                                { id: 'hindi', label: 'हिन्दी संस्करण (Hindi)' }
                            ].map(tab => (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setReadingMode(tab.id)}
                                    style={{
                                        padding: '8px 16px',
                                        borderRadius: '8px',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontSize: '13px',
                                        fontWeight: 600,
                                        backgroundColor: readingMode === tab.id ? 'var(--primary-maroon)' : 'transparent',
                                        color: readingMode === tab.id ? '#fff' : 'var(--text-charcoal)',
                                        transition: 'all 0.2s ease'
                                    }}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {readingMode === 'english' && (
                            <section aria-label="English Translation and Commentary" style={{ marginBottom: '36px' }}>
                                <article style={{
                                    fontFamily: 'var(--font-body)',
                                    fontSize: '18px',
                                    lineHeight: '1.85',
                                    color: 'var(--text-charcoal)'
                                }} dangerouslySetInnerHTML={{ __html: story.englishContent }} />
                            </section>
                        )}

                        {readingMode === 'hindi' && (
                            <section aria-label="Hindi Edition" style={{ marginBottom: '36px' }}>
                                <article style={{
                                    fontFamily: 'var(--font-heading)',
                                    fontSize: '18px',
                                    lineHeight: '1.85',
                                    color: 'var(--text-charcoal)'
                                }} dangerouslySetInnerHTML={{ __html: story.hindiContent || story.englishContent }} />
                            </section>
                        )}

                        {readingMode === 'nepali' && (
                            <section aria-label="Original Nepali Story" style={{
                                padding: '28px',
                                backgroundColor: 'rgba(180, 83, 9, 0.03)',
                                border: '1px solid rgba(180, 83, 9, 0.16)',
                                borderRadius: '16px'
                            }}>
                                <h2 style={{
                                    fontFamily: 'var(--font-heading)',
                                    fontSize: '22px',
                                    color: 'var(--primary-maroon)',
                                    marginTop: 0,
                                    marginBottom: '20px',
                                    paddingBottom: '12px',
                                    borderBottom: '1px solid rgba(139, 0, 0, 0.12)'
                                }}>
                                    मूल नेपाली कथा • Original Nepali Story
                                </h2>
                                <article style={{
                                    fontFamily: 'var(--font-heading)',
                                    fontSize: '18px',
                                    lineHeight: '1.8',
                                    color: 'var(--text-charcoal)',
                                    whiteSpace: 'pre-wrap'
                                }} dangerouslySetInnerHTML={{ __html: story.content }} />
                            </section>
                        )}
                    </>
                ) : (
                    <>
                        <EnglishSummaryCard text={story.englishSummary} />
                        <article style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '18px',
                            lineHeight: '1.8',
                            color: 'var(--text-charcoal)',
                            whiteSpace: 'pre-wrap'
                        }} dangerouslySetInnerHTML={{ __html: story.content }} />
                    </>
                )}

                <div style={{ height: '40px' }} />

                {/* Hidden Premium Card for Capture - Rendered Off-screen */}
                <div style={{ position: 'absolute', top: '-9999px', left: '-9999px' }}>
                    <PremiumShareCard
                        ref={shareCardRef}
                        title={story.title}
                        excerpt={story.content.substring(0, 150).replace(/<[^>]*>?/gm, '') + "..."}
                        author={story.author}
                    />
                </div>

                {/* Social Actions */}
                <div style={{ display: 'flex', gap: '16px', marginTop: '32px', marginBottom: '40px', justifyContent: 'center' }}>
                    <LikeButton id={story.id} collectionName="stories" />
                    <SocialShare elementRef={shareCardRef} title={story.title} />
                </div>

                {/* Content Context (User Request) */}
                <ContentContext data={story.about} />

                {/* Author Box */}
                <div style={{
                    backgroundColor: 'var(--bg-paper-dark)',
                    padding: '24px',
                    borderRadius: '16px',
                    marginBottom: '40px',
                    textAlign: 'center'
                }}>
                    <div style={{ width: '64px', height: '64px', borderRadius: '50%', margin: '0 auto 12px', overflow: 'hidden' }}>
                        <img src={`https://ui-avatars.com/api/?name=${story.author}&background=random`} alt="Author" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <h3 style={{ fontSize: '18px', marginBottom: '4px' }}>{story.author}</h3>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px' }}>Author</p>
                </div>

                <div style={{ height: '2px', background: 'rgba(0,0,0,0.05)', marginBottom: '40px' }} />

                {/* Integration of Retention Loop (Read Next & Subscribe) */}
                <RetentionLoop currentId={story.id} type="story" />

                <div style={{ height: '2px', background: 'rgba(0,0,0,0.05)', marginBottom: '40px' }} />

                {/* Comments */}
                <CommentSection id={story.id} collectionName="stories" />

            </div>
        </div>
    );
};

export default StoryDetail;
