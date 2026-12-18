import React, { useEffect, useRef } from 'react';
import { Music, MapPin, Calendar, Heart, Sparkles, Quote, Disc3, RefreshCw } from 'lucide-react';
import SEO from '../components/SEO';
import BackButton from '../components/BackButton';
import SocialShare from '../components/SocialShare';
import LikeButton from '../components/LikeButton';
import CommentSection from '../components/CommentSection';
import EditionLanguageBar from '../components/EditionLanguageBar';
import { useReadingLanguage } from '../context/ReadingLanguageContext';

const ShradhanjaliYadumani = () => {
    const sectionRefs = useRef([]);
    const contentRef = useRef(null);
    const { readingMode, setReadingMode } = useReadingLanguage();

    useEffect(() => {
        const observerOptions = { threshold: 0.1, rootMargin: '0px' };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active');
                }
            });
        }, observerOptions);

        sectionRefs.current.forEach(ref => { if (ref) observer.observe(ref); });
        return () => observer.disconnect();
        
    }, []);

    // Scroll to top on mount
    useEffect(() => { window.scrollTo(0, 0); }, []);

    const songs = [
        {
            title: "Shubhakamana Timilai (शुभकामना तिमीलाई)",
            lyrics: "शुभकामना तिमीलाई \nफलोस् फुलोस् भोलिको जीवन \nयही नै कामना। शुभकामना...",
            meaning: "Good Wishes to You: A heartfelt blessing for a loved one's bright and blossoming future. Beyond personal affection, the song radiates optimism, warmth, and steady encouragement through life's uncertainties. — यस गीतमा मानवीय सम्बन्धभित्रको पवित्र शुभेच्छा र आशीर्वादको भावना अभिव्यक्त भएको छ।"
        },
        {
            title: "Madaluko Talaima Nachi (मादलुको तालैमा नाची)",
            lyrics: "मादलुको तालैमा नाची\nबाँसुरीको स्वरैमा गाई\nघुमी घुमी नाचहे मारुनी...",
            meaning: "Dancing to the Rhythm of Madal: A vibrant celebration of Himalayan folk festivals, community joy, and cultural unity centered on the traditional madal drum, bamboo flute, and Maruni dance. — यो गीत नेपाली लोकजीवनको जीवन्त चित्र हो जसले सांस्कृतिक निरन्तरता र उल्लास उजागर गर्दछ।"
        },
        {
            title: "Kasle Mero Batoma Kada (कसले मेरो बाटोमा काँडा रोपिदिन्छ)",
            lyrics: "कसले मेरो बाटोमा काँडा रोपिदिन्छ\nकसले मेरो छातीमा पिर थपिदिन्छ....\nतिमी काँडा रोप्दै जाउ म सुसेल्दै जाउँला\nभेटेसम्म तिम्रो भूल सच्चाउदै जाउँला।",
            meaning: "Who Plants Thorns Upon My Path: A profound anthem of forgiveness and inner strength—responding to betrayal not with hatred, but by walking forward whistling and gently mending wrongs. — यस गीतले प्रतिकूल परिस्थितिमा पनि धैर्य, सहिष्णुता र क्षमाशीलताको बाटो रोज्नुपर्ने सन्देश दिन्छ।"
        },
        {
            title: "Mutuma Kada Bije (मुटुमा काँडा बिजे)",
            lyrics: "मुटुमा काँडा बिजे हाँसीहाँसी सहनुपर्छ\nजिन्दगीको गोरेटोमा सुख दुःख झेल्नुपर्छ।",
            meaning: "Thorns in the Heart: A philosophical reflection on accepting both joy and sorrow along life's trail with a smiling, unbroken spirit—teaching that quiet endurance is true courage. — यहाँ दुःख, पीडा र संघर्षलाई जीवनको अभिन्न अङ्गका रूपमा स्वीकार गरी सकारात्मक दृष्टिकोणले अघि बढ्न प्रेरित गरिएको छ।"
        },
        {
            title: "Niras Yo Jindagima (निरस यो जिन्दगीमा)",
            lyrics: "निरस यो जिन्दगीमा गीत पनि देउ कल्पना\nरित्तो यो सम्झनामा याद बनिदेउ कल्पना\nकालो यो रातहरूमा ज्योति भएर चन्द्रमा\nमेरै बनेर साथमा सपना बनिदेउ सम्झना।",
            meaning: "In This Drab Life: Born from quiet solitude, the song transforms longing and memory into light—invoking imagination and music as moonlight illuminating dark nights. — जीवन जब निरस महसुस हुन्छ, त्यतिबेला प्रेम, कल्पना र स्मृतिहरूले त्यसलाई अर्थपूर्ण बनाउँछन्।"
        },
        {
            title: "Jaha Rahepani Geetma (जहाँ रहेपनि गीतमा)",
            lyrics: "जहाँ रहेपनि गीतमा मेरो तिम्रै हुने छ,\nधोका नै सही म माथि तिम्रो यो गुण रहने छ -\nसाँझको यामको गहना बनी जुनकिरी बाले झैँ,\nएकान्त पाखामा मोहिनी फिजाई बतास चले झैँ-\nहिँड्दा तिमी पाउमा नुपुर रुन्झुन् रुन्झुन हुनेछ...",
            meaning: "Wherever You Are, In My Song: A timeless ballad of selfless devotion—showing how genuine love endures beyond distance or disappointment, echoing like fireflies at dusk and anklets along quiet hillsides. — दूरी, समय वा परिस्थितिले साँचो प्रेमलाई कमजोर पार्न सक्दैन भन्ने भाव यसमा स्पष्ट छ।"
        }
    ];

    return (
        <div className="shradhanjali-memorial">
            <SEO
                title="Tribute to Yadumani Sharma — Folk Singer & AIR Guwahati Artist | Sahitya Sanskriti"
                description="Heartfelt memorial tribute by Dr. Tilak Sarmah celebrating the musical legacy, All India Radio Guwahati days, and personal memories of Assamese-Nepali folk singer Yadumani Sharma."
                article={true}
            />
            <BackButton />
            <style>{`
                .shradhanjali-memorial { 
                    /* Lightened pure black to a warm, premium dark sepia/gold tone */
                    background: #1c1611; 
                    color: #e0d0b0; 
                    font-family: 'var(--font-body)', 'serif'; 
                    overflow-x: hidden; 
                    position: relative; 
                    padding-bottom: 100px;
                }
                .reveal { opacity: 0; transform: translateY(40px); transition: all 1.2s cubic-bezier(0.16, 1, 0.3, 1); }
                .reveal-active { opacity: 1 !important; transform: translateY(0) !important; }
                
                /* The Glow overlay */
                .glow-overlay { 
                    position: fixed; top: 0; left: 0; width: 100%; height: 100%; 
                    background: radial-gradient(circle at 50% 30%, rgba(212, 175, 55, 0.12) 0%, transparent 60%); 
                    pointer-events: none; z-index: 1; 
                }
                
                /* Typography (Fluid for Mobile) */
                .fluid-text { font-size: clamp(17px, 2.5vw, 20px); line-height: 2.0; opacity: 0.9; margin-bottom: 24px; color: rgba(255,255,255,0.85); text-align: justify; }
                .fluid-heading { font-size: clamp(28px, 5vw, 48px); color: #D4AF37; font-family: 'var(--font-heading)', serif; margin-bottom: 20px; text-shadow: 0 4px 20px rgba(0,0,0,0.5); }
                
                /* Layout Containers */
                .content-wrapper { max-width: 1000px; margin: 0 auto; padding: 0 20px; position: relative; z-index: 2; }
                
                /* Hero */
                .hero-section { min-height: 80vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 100px 20px 40px; }
                .hero-shloka { font-size: clamp(22px, 4vw, 32px); color: #D4AF37; max-width: 800px; margin-bottom: 20px; line-height: 1.8; font-style: italic; text-shadow: 0 2px 10px rgba(0,0,0,0.5); }
                
                /* Premium Glass Card */
                .premium-card {
                    background: rgba(255, 255, 255, 0.03);
                    backdrop-filter: blur(16px);
                    border: 1px solid rgba(212, 175, 55, 0.15);
                    border-radius: 32px;
                    padding: clamp(30px, 6vw, 60px);
                    margin-bottom: 60px;
                    box-shadow: 0 30px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1);
                }

                /* Highlight Box for Extracted Quote */
                .highlight-quote-box {
                    background: linear-gradient(145deg, rgba(212, 175, 55, 0.1), rgba(0,0,0,0.3));
                    border-left: 4px solid #D4AF37;
                    padding: 30px;
                    border-radius: 0 20px 20px 0;
                    margin: 40px 0;
                    font-size: clamp(18px, 2.5vw, 22px);
                    line-height: 1.8;
                    font-style: italic;
                    color: #D4AF37;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                }

                /* Portrait */
                .portrait-wrap { text-align: center; margin-bottom: 50px; }
                .portrait-img { 
                    width: 250px; height: 250px; border-radius: 50%; object-fit: cover; 
                    border: 4px solid rgba(212, 175, 55, 0.3); box-shadow: 0 0 50px rgba(212, 175, 55, 0.2); 
                    margin: 0 auto 30px; filter: sepia(0.2) contrast(1.1);
                }

                /* Interactive Flip Cards (Treasure Map Style) */
                .flip-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 30px; margin-top: 40px; perspective: 1000px; }
                .flip-card { background: transparent; height: 420px; perspective: 1000px; cursor: pointer; }
                .flip-card-inner { position: relative; width: 100%; height: 100%; text-align: center; transition: transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275); transform-style: preserve-3d; }
                .flip-card:hover .flip-card-inner, .flip-card:active .flip-card-inner { transform: rotateY(180deg); }
                
                .flip-card-front, .flip-card-back {
                    position: absolute; width: 100%; height: 100%; backface-visibility: hidden;
                    border-radius: 20px; padding: 30px; display: flex; flex-direction: column; justify-content: center;
                    border: 1px solid rgba(212, 175, 55, 0.2);
                }
                .flip-card-front { 
                    background: linear-gradient(145deg, rgba(40,30,20,0.8), rgba(20,15,10,0.9)); 
                    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
                }
                .flip-card-back { 
                    background: linear-gradient(145deg, rgba(212,175,55,0.15), rgba(20,15,10,0.95)); 
                    transform: rotateY(180deg); 
                    border-color: #D4AF37;
                    align-items: flex-start; text-align: left; overflow-y: auto;
                }
                
                .song-lyric { font-size: 18px; line-height: 1.8; font-style: italic; color: #e0d0b0; opacity: 0.9; white-space: pre-line; margin-bottom: 20px; }
                .song-meaning { font-size: 15px; line-height: 1.8; color: #fff; opacity: 0.9; text-align: justify; }

                /* Premium Interaction Button on Card */
                .flip-button {
                    margin-top: auto;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    background: rgba(212, 175, 55, 0.1);
                    border: 1px solid rgba(212, 175, 55, 0.5);
                    color: #D4AF37;
                    padding: 10px 20px;
                    border-radius: 30px;
                    font-size: 14px;
                    font-weight: 600;
                    letter-spacing: 1px;
                    text-transform: uppercase;
                    animation: buttonPulse 2s infinite;
                }

                @keyframes buttonPulse {
                    0% { box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.4); }
                    70% { box-shadow: 0 0 0 10px rgba(212, 175, 55, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(212, 175, 55, 0); }
                }

                /* Signature Block */
                .signature-block { text-align: right; margin-top: 60px; padding-top: 30px; border-top: 1px solid rgba(212,175,55,0.2); }
                .signature-text { color: #D4AF37; font-size: clamp(20px, 3vw, 28px); font-family: 'var(--font-heading)', serif; font-style: italic; }
            `}</style>

            <div className="glow-overlay" />
            
            <header className="hero-section">
                <div className="reveal" ref={el => sectionRefs.current[0] = el}>
                    <Sparkles size={48} color="#D4AF37" style={{ margin: '0 auto 30px' }} />
                    <p className="hero-shloka">“कालचक्रं यथा नित्यं, भ्रमते न निवर्तते।<br />तथा जीवनमृत्युभ्यां, लोकः सर्वः प्रवर्तते॥”</p>
                    <p style={{ opacity: 0.7, fontSize: 'clamp(16px, 2vw, 20px)', maxWidth: '700px', margin: '20px auto', lineHeight: '1.8' }}>
                        - जसरी कालचक्र सधैं घुमिरहन्छ र कहिल्यै रोकिँदैन, त्यसरी नै जीवन र मृत्युको चक्र संसारमा चलिरहन्छ।
                    </p>
                </div>
            </header>

            <div className="content-wrapper" ref={contentRef}>
                <EditionLanguageBar mode={readingMode} onChange={setReadingMode} theme="dark" />
                {/* Intro Section */}
                <section className="reveal premium-card" ref={el => sectionRefs.current[1] = el}>
                    <div className="portrait-wrap">
                        <img src="/shradhanjali_tribute_portrait_1775849567109.png" alt="Yadumani Sharma" className="portrait-img" />
                        <h1 className="fluid-heading">Artist Yadumani Sharma <span style={{ display: 'block', fontSize: '0.65em', opacity: 0.85, marginTop: '6px' }}>कलाकार यदुमनि शर्मा</span></h1>
                        <p style={{ fontSize: '18px', color: '#a0a090', letterSpacing: '4px', textTransform: 'uppercase' }}>A Musical Legacy Remembered</p>
                    </div>

                    {readingMode === 'english' && (
                    <div className="fluid-text">
                        <p><strong>Yadumani Sharma</strong> holds a cherished place among the cultural pioneers of Assam's Gorkha community. Drawn from early childhood to music and literature, he completed his Pre-University examination in 1975 and dedicated his creative energy to nurturing Nepali folk culture, stage programs, and community consciousness across the Gohpur region during the turbulent years of the Assam Agitation.</p>
                        <p>Recognizing that festivals, spiritual faith, and song flow together like a single river, he trained village youth in dance and musical theater—remembered fondly by performers like Sewa Devi who danced under his mentorship. Beyond Nepali melodies, he sang fluently in Assamese, Hindi, and Bengali, earning early acclaim performing timeless compositions by Samar Hazarika, Dr. Bhupen Hazarika, and Hiren Bhattacharya.</p>
                        <p>In 1979, Yadumani Sharma gained recognition as an approved radio artist at <strong>All India Radio (AIR) Guwahati</strong>, during the golden era of the Nepali Purbanchal broadcast coordinated by Ganga Sharma. In an age before television or digital streaming, families across Northeast India gathered around radio sets every afternoon at 3:15 PM waiting for that signature flute prelude and his expressive voice.</p>
                    </div>
                    )}

                    {readingMode === 'hindi' && (
                    <div className="fluid-text">
                        <p>असम के गोर्खा समाज में विशिष्ट स्थान रखने वाले लोकसंगीत साधक <strong>यदुमनि शर्मा</strong> ने सन् 1975 में प्री-यूनिवर्सिटी परीक्षा उत्तीर्ण करने के पश्चात गहपुर क्षेत्र में नेपाली गीत, नृत्य और सांस्कृतिक चेतना को जन-जन तक पहुँचाया।</p>
                        <p>उन्होंने केवल नेपाली ही नहीं, अपितु असमिया, हिन्दी और बंगाली भाषाओं में भी गीत गाकर समर हजारिका, डॉ. भूपेन हजारिका और हिरेन भट्टाचार्य की रचनाओं से कम आयु में ही प्रसिद्धि प्राप्त की। सन् 1979 में वे <strong>आकाशवाणी (All India Radio) गुवाहाटी</strong> के स्वीकृत रेडियो कलाकार बने—जहाँ अपराह्न 3:15 बजे पूर्वांचल कार्यक्रम में बांसुरी की धुन के साथ उनके गीत पूरे पूर्वोत्तर के श्रोताओं को मंत्रमुग्ध करते थे।</p>
                    </div>
                    )}

                    {readingMode === 'nepali' && (
                    <div className="fluid-text">
                        <p>असमे गोर्खा समाजका विशिष्ट व्यक्तित्व यदुमनि शर्मा हाम्रो समाजमा परिचित नाम हो। सानैदेखि संगीत साहित्य आदि क्षेत्रमा रुचि राख्ने यदुमनि शर्मा सन् १९७५ मा पि यु परीक्षा पास गरिसकेपछि सांस्कृतिक क्षेत्रमा आफ्नो योगदान अघि बढाउँछन्। गहपुर क्षेत्रमा नेपाली समाजमा गोर्खाली संस्कृतिलाई गीत र संस्कृतिका विभिन्न कार्यक्रम गराएर सामाजिक सांस्कृतिक भावना जगाएका छन्।</p>
                        
                        <p>त्यसबेला देशमा असम आन्दोलनको सुरुवातको समय बृहत समाजसँग मिलेर बस्नुपर्ने त्यसको साथै आफ्नो सांस्कृतिक परिवेशलाई मलजल गर्ने क्षेत्रमा उनको योगदान उल्लेखनीय छ। गोर्खाली समाज संस्कृति भानु जयन्ती, देवकोटा जयन्ती, कटुवाल जयन्ती आदिका साथै विभिन्न चाडपर्वहरूमा सांस्कृतिक कार्यक्रम र गीत उत्सवादीले नै मलजल भएका छन्। हाम्रो चाडपर्व धर्मीय आस्था र परम्परा र हाम्रो संस्कृतिलाई छुट्याउन नसकिने एउटै खोलाको पानी भएर बगेको छ। उहाँले सिकाएका गीत नृत्यका साथै सांस्कृतिक कार्यक्रमहरू गाउँघरमा उहाँहरुकै नेतृत्वमा हुन्थ्यो भन्ने प्रसङ्ग भग्नी सेवा देवीले आफैं नाचेको कुरा उल्लेख गर्नुहुन्छ।</p>

                        <p>यस क्षेत्रमा यदुमनि शर्माको गहपुर क्षेत्रमा उल्लेखनीय योगदान छ। उनले केवल नेपाली गीत मात्र होइन असमीया, हिन्दी, बङ्गाली विभिन्न भाषामा गीत गाएका छन्। विशेषगरी समर हजारीका, भुपेन हजारीका, हिरेन भट्टचार्य आदि आदिका गीतहरू मञ्चमा गाएर यदुमनि शर्माले कम उमेर मै स्वीकृति पाएका थिए।</p>

                        <p>हामी साना थियौँ ताते ताते गर्दै गरेको बेलामा सन् १९७९ मा उनी अल इन्डिया रेडियो गुहाटीमा रेडियो आर्टिस्टको रुपमा स्वीकृति पाउँछन्। अल इन्डिया रेडियो गुहाटीको नेपाली सेक्सनका सेक्सन सहयोगी गंगा शर्माको सक्रियतामा त्यो विभाग चलिरहेको थियो। हामीले सानामा सुन्ने गर्थ्यो, अल इन्डिया रेडियो गुहाटीको पूर्वाञ्चल कार्यक्रममा ३. १५ बजे समयमा श्रुतिमधुर बाँसुरीको धुनले पूर्वाञ्चलका गोर्खालीहरू सुन्न धीरभइ रेडियो नजदिक बसी रहेका हुन्थे। त्यसबेला हामी सानै थियौं। गीत सुन्ने अर्को कुनै साधन थिएन। रेडियोमै सबै मानिस निर्भर थिए।</p>

                        <p>असमका विभिन्न कलाकारहरूले दिएको योगदान भित्र यदुमनि शर्मा जस्ता प्रतिभाको योगदान यो समाजका लागि उल्लेखनीय छ।</p>
                    </div>
                    )}
                </section>

                {/* The Treasure Map of Songs */}
                <section className="reveal" ref={el => sectionRefs.current[2] = el} style={{ marginTop: '100px', marginBottom: '100px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <Disc3 size={40} color="#D4AF37" style={{ margin: '0 auto 20px' }} />
                        <h2 className="fluid-heading">संगीतका मर्महरू</h2>
                        <p style={{ color: '#D4AF37', opacity: 0.8, fontSize: '16px', letterSpacing: '1px' }}>Flip the cards to reveal the profound meanings</p>
                    </div>

                    <div className="flip-grid">
                        {songs.map((song, idx) => (
                            <div key={idx} className="reveal flip-card" ref={el => sectionRefs.current[3 + idx] = el}>
                                <div className="flip-card-inner">
                                    {/* Front side - Lyrics */}
                                    <div className="flip-card-front">
                                        <Music size={24} color="#D4AF37" style={{ margin: '0 auto 20px' }} />
                                        <h3 style={{ color: '#D4AF37', fontSize: '22px', marginBottom: '20px', fontFamily: 'var(--font-heading)' }}>{song.title}</h3>
                                        <p className="song-lyric">"{song.lyrics}"</p>
                                        
                                        {/* Premium Visible Interaction Button */}
                                        <div className="flip-button">
                                            <RefreshCw size={16} /> View Meaning
                                        </div>
                                    </div>
                                    
                                    {/* Back side - Meaning */}
                                    <div className="flip-card-back">
                                        <Quote size={20} color="#D4AF37" style={{ marginBottom: '15px', flexShrink: 0 }} />
                                        <p className="song-meaning">{song.meaning}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Personal Memories */}
                <section className="reveal premium-card" ref={el => sectionRefs.current[10] = el}>
                    <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <Heart size={36} color="#D4AF37" fill="rgba(212,175,55,0.2)" style={{ margin: '0 auto 15px' }} />
                        <h2 className="fluid-heading">एक आत्मीय साइनो</h2>
                    </div>

                    <div className="highlight-quote-box">
                        "A poet or artist's expression is never merely a private voice—it gives outward light to the shared joys, struggles, tenderness, and longings resting inside every human heart. Yadumani Sharma was one such inspiring artist."
                    </div>

                    {readingMode === 'english' && (
                    <div className="fluid-text">
                        <p>Beyond public stages, Yadumani Sharma shared an intimate family bond with <strong>Dr. Tilak Sarmah</strong> as his maternal uncle-in-law (<em>Mama Sasura</em>) through marriage into the Timsina family of Gohpur. Whenever Dr. Sarmah visited during Dashain or family gatherings—first from Gogamukh and later in Gohpur—his eyes immediately turned toward the harmonium, tabla, and guitar arranged lovingly in the parlor.</p>
                        <p>As soon as Dr. Sarmah opened the harmonium to hum a tune, Yadumani Sharma would join him, recounting musical memories and singing with luminous clarity, refined diction, and effortless rhythmic grace—even when frail health made singing difficult in his later years. His home remained a living sanctuary of song and cultural dialogue until his passing on <strong>April 2, 2025</strong>, leaving behind an inspiring legacy for future generations of artists.</p>
                    </div>
                    )}

                    {readingMode === 'hindi' && (
                    <div className="fluid-text">
                        <p>सार्वजनिक मंचों से परे यदुमनि शर्मा जी <strong>डॉ. तिलक शर्मा</strong> के साथ आत्मीय पारिवारिक सम्बन्ध (मामा ससुर) में जुड़े थे। गोगामुख और बाद में गहपुर में जब भी डॉ. शर्मा दशहरे आदि अवसरों पर उनके घर जाते, बैठक में सजे हारमोनियम, तबला और गिटार स्वतः आकर्षित कर लेते।</p>
                        <p>जैसे ही डॉ. शर्मा हारमोनियम पर गुनगुनाते, यदुमनि शर्मा जी पुराने संगीत प्रसंग सुनाते हुए अपनी मधुर आवाज़ और अद्भुत शब्द-उच्चारण से गीत सुनाने लगते—अस्वस्थता के दिनों में भी संगीत के प्रति उनका प्रेम अडिग रहा। <strong>2 अप्रैल 2025</strong> को उनके निधन से समाज ने एक अनुपम संगीत साधक को खो दिया।</p>
                    </div>
                    )}

                    {readingMode === 'nepali' && (
                    <div className="fluid-text">
                        <p>अब हाम्रो साइनो सम्पर्कको कुरो गर्नु हो भने हाम्रो सम्बन्ध गहपूर निवासी तिम्सिना परिवारकै भान्जी उमाकान्त तिम्सिनाकी छोरीसँग हाम्रो दाम्पत्य जीवन सुरु हुँदा यदुमनि शर्मा हाम्रा मामा ससुराको सम्बन्धमा गाँसिनुभएको छ। पहिला उहाँको गोगामुखमा बसोबास थियो। भेटघाट कम्ती थियो। जब गहपुरमा बस्न थाल्नुभयो तब वर्षमा दुई एकपल्ट भेट्ने मौका हुनथाल्यो। म उनीप्रति आग्रही पनि थिएँ। किनकि उनी एकजना विशिष्ट कलाकार हुनुहुन्छ कलाकारप्रति मेरो त्यसै झुकाउ पनि छ। गीत सुन्ने गुनगुनाउने बानी पनि छ।</p>
                        
                        <p>त्यसैले जब म ससुराल जान्छु त्यसबेला मामा ससुराको घरमा र काका ससुरा लिला तिम्सिनाको घरमा पनि पुग्छु नै। त्यहीमाथि ज्वाईंहरूलाई ससुराली मामा ससुरा भनेपछि दशैंमा जानुपर्ने हुन्छ नै। यो पनि एउटा खुसीको मुहुर्त नै हुन्थ्यो। जब म मामाको घरमा जान्थे उहाँ हार्मोनियम तबला गिटार घरमा सजाइरहेको हुन्थ्यो। उहाँहरुसँग सादरपूर्वक भेटघाटले खुसीको परिवेश बनिन्थ्यो। यति हुँदाहुँदै मेरो दृष्टि सजाएर राखिएको बाद्य बाजनातिरै पुग्दथ्यो। जब म हार्मोनियम खोलेर गुनगुनाउन थाल्थे, तब मामा ससुरा आएर सोध्नुहुन्थ्यो। अनि बसी बियालोमा विगतका गीतका प्रसङ्गहरु गर्नुहुन्थ्यो। उहाँले आफै हार्मोनियम बजाएर गीत गाउनुहुन्थ्यो। त्यसबेलाका गीतहरूको लय मिठास स्वाद छुट्टै छ। गीतहरूमा सालिनता छ शब्दहरूमा लय, अलङ्कार र अभिव्यञ्जना छ। म एक टक लागेर मुग्ध भई सुन्दथेँ। दशैंको टिको लाउने प्रसङ्ग त्यसबेला हामी भुलेका हुन्थ्यौ।</p>
                        
                        <p>माइजु भन्नुहुन्थ्यो अहिले बिरामी हुनुहुन्छ साह्रै गाउन सक्नुहुन्न। तपाईँ आउदा मामा मात्रै यसरी गाउनुभएको हो। त्यो अघिको समय भुल्न सक्नुहुन्न तपाईं आउँदा साह्रै राम्रो लाग्छ। ब्युझाइदिए जस्तो लाग्छ। कोहीबेला मामा गीतका प्रसङ्गमा भावुक हुनुहुन्थ्यो। मामाले गाएको बेलामा मैले केही समय मोबाइल रेकर्ड गरेर सञ्जालमा पनि हालेको मलाई अनुभव छ। म मामाप्रति माइजुको अगाध निष्ठा र माया प्रेम देख्दथे।</p>
                        
                        <p>मामाका गीतहरूमा शब्द चयनको गाम्भिर्यतालाई शब्द उच्चारणको विशिष्टता र एक शब्दसँग अर्को शब्दको लयात्मक संयोजन छुट्टै पहिचान छ। सबै गायकको गलामा यो विशिष्टता देखिँदैन। मामाको घर सांस्कृतिक चर्चाको एउटा केन्द्र बनेर रहेको थियो र वर्तमान पनि रहेको छ।</p>

                        <p>अन्त्यमा मामाले परिवारमा छोराछोरी नातिनातिना सबैलाई छाडेर गतवर्ष सन् २०२५ को २ एप्रिलमा यो लोक बाट परलोकगामी हुनुभयो। उहाँको आकस्मिक वियोगले समाजलाई धेरै क्षति पुर्याएको छ। उहाँले दिएको योगदान आउने पिढीका लागि प्रेरणा बनोस्। मामाको वर्षदिनको श्रद्धाञ्जली अनुष्ठानमा यिनै दुई शब्दद्वारा हार्दिक श्रद्धाञ्जली ज्ञापन गर्दछु।</p>
                        
                        <p style={{ textAlign: 'center', color: '#D4AF37', marginTop: '30px', fontSize: '24px' }}>ॐ शान्तिः शान्तिः शान्तिः।</p>
                    </div>
                    )}

                    <div className="signature-block">
                        <div className="signature-text">— ड० तिलक शर्मा</div>
                        <div style={{ color: '#a0a090', fontSize: '16px', marginTop: '5px' }}>जामुगुडीहाट</div>
                    </div>
                </section>

                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '20px', marginBottom: '40px' }}>
                    <LikeButton id="yadumani-sharma" collectionName="shradhanjali" />
                    <SocialShare elementRef={contentRef} title="श्रद्धाञ्जली: कलाकार यदुमनि शर्मा" />
                </div>

                <div style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '80px', paddingLeft: '20px', paddingRight: '20px' }}>
                    <CommentSection id="yadumani-sharma" collectionName="shradhanjali" />
                </div>
            </div>
        </div>
    );
};

export default ShradhanjaliYadumani;
