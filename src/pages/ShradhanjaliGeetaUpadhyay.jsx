import React, { useEffect, useRef, useState } from 'react';
import SEO from '../components/SEO';
import BackButton from '../components/BackButton';
import SocialShare from '../components/SocialShare';
import LikeButton from '../components/LikeButton';
import CommentSection from '../components/CommentSection';

const ShradhanjaliGeetaUpadhyay = () => {
    const contentRef = useRef(null);
    const [readingMode, setReadingMode] = useState('english');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="memorial-container">
            <style>{`
                .memorial-container {
                    background-color: #FDFAFC;
                    min-height: 100vh;
                    font-family: 'Merriweather', 'Georgia', serif;
                    color: #2c2c2c;
                    padding-bottom: 100px;
                }
                .memorial-header {
                    text-align: center;
                    padding: 80px 20px 40px;
                    max-width: 900px;
                    margin: 0 auto;
                }
                .memorial-title {
                    font-size: clamp(32px, 5vw, 54px);
                    color: #1a1a1a;
                    margin-bottom: 20px;
                    line-height: 1.2;
                    font-weight: 700;
                }
                .memorial-subtitle {
                    font-size: clamp(18px, 3vw, 24px);
                    color: #8C7853;
                    font-weight: 600;
                    letter-spacing: 2px;
                    text-transform: uppercase;
                    margin-bottom: 40px;
                    display: block;
                }
                .shloka-box {
                    background: #fff;
                    padding: 40px;
                    border-radius: 12px;
                    box-shadow: 0 10px 40px rgba(140, 120, 83, 0.08);
                    border: 1px solid rgba(140, 120, 83, 0.15);
                    margin: 0 auto 60px;
                    position: relative;
                }
                .shloka-box::before {
                    content: '❝';
                    font-size: 80px;
                    color: rgba(140, 120, 83, 0.15);
                    position: absolute;
                    top: -10px;
                    left: 20px;
                    font-family: sans-serif;
                }
                .shloka-text {
                    font-size: 24px;
                    font-style: italic;
                    color: #333;
                    line-height: 1.6;
                    margin-bottom: 15px;
                }
                .shloka-meaning {
                    font-size: 18px;
                    color: #666;
                    line-height: 1.8;
                }
                .content-wrapper {
                    max-width: 850px;
                    margin: 0 auto;
                    padding: 0 25px;
                    background: #fff;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.03);
                    border-radius: 16px;
                    padding: 60px 50px;
                }
                @media (max-width: 768px) {
                    .content-wrapper { padding: 40px 25px; }
                }
                .memorial-paragraph {
                    font-size: 20px;
                    line-height: 2.2;
                    margin-bottom: 35px;
                    color: #444;
                    text-align: justify;
                }
                .memorial-paragraph:first-of-type::first-letter {
                    font-size: 80px;
                    line-height: 60px;
                    float: left;
                    margin-right: 15px;
                    margin-top: 5px;
                    color: #8C7853;
                    font-weight: bold;
                }
                .photo-right {
                    float: right;
                    width: 300px;
                    margin: 10px 0 30px 40px;
                    border-radius: 8px;
                    box-shadow: 0 15px 35px rgba(0,0,0,0.1);
                    border: 8px solid #fff;
                }
                .photo-left {
                    float: left;
                    width: 300px;
                    margin: 10px 40px 30px 0;
                    border-radius: 8px;
                    box-shadow: 0 15px 35px rgba(0,0,0,0.1);
                    border: 8px solid #fff;
                }
                .photo-center {
                    display: block;
                    width: 100%;
                    max-width: 600px;
                    margin: 50px auto;
                    border-radius: 8px;
                    box-shadow: 0 15px 35px rgba(0,0,0,0.1);
                    border: 8px solid #fff;
                }
                @media (max-width: 768px) {
                    .photo-right, .photo-left {
                        float: none;
                        width: 100%;
                        max-width: 400px;
                        margin: 30px auto;
                        display: block;
                    }
                }
                .memorial-list {
                    list-style: none;
                    padding-left: 0;
                    margin-bottom: 40px;
                }
                .memorial-list li {
                    font-size: 19px;
                    line-height: 1.8;
                    margin-bottom: 15px;
                    padding-left: 30px;
                    position: relative;
                }
                .memorial-list li::before {
                    content: '❖';
                    position: absolute;
                    left: 0;
                    top: 2px;
                    color: #8C7853;
                }
                .sub-heading {
                    font-size: 26px;
                    color: #1a1a1a;
                    margin: 50px 0 25px;
                    font-weight: 700;
                    border-bottom: 2px solid rgba(140, 120, 83, 0.2);
                    padding-bottom: 10px;
                    display: inline-block;
                }
                .farewell-block {
                    text-align: center;
                    margin-top: 80px;
                    padding: 50px;
                    background: #FAF9F6;
                    border-radius: 12px;
                    border: 1px solid rgba(140, 120, 83, 0.2);
                }
                .farewell-block p {
                    font-size: 22px;
                    font-style: italic;
                    color: #555;
                    line-height: 1.8;
                }
                .om-shanti {
                    font-size: 36px;
                    color: #8C7853;
                    font-weight: bold;
                    letter-spacing: 5px;
                    margin-top: 30px;
                }
            `}</style>
            
            <SEO
                title="Padma Shri Geeta Upadhyay — Bridge Between Assamese & Nepali Literature"
                description="Memorial biography and tribute by Dr. Tilak Sarmah honoring Sahitya Akademi and Padma Shri awardee Geeta Upadhyay (1939–2026), pioneering educator and translator of Anne Frank's Diary."
                article={true}
            />
            <BackButton />
            
            <div className="memorial-header">
                <h1 className="memorial-title">Geeta Upadhyay: A Bridge Between Cultures <span style={{ display: 'block', fontSize: '0.62em', opacity: 0.8, marginTop: '8px' }}>हामी सबैकी दिदी: गीता उपाध्यायको स्मृतिमा</span></h1>
                <span className="memorial-subtitle">Educator, Author &amp; Cultural Bridge (1939–2026)</span>
                
                <div className="shloka-box">
                    <div className="shloka-text">
                        जयन्ति ते सुकृतिनो रससिद्धाः कवीश्वराः<br />
                        नास्ति येषां यशःकाये जरास्मरणजं भयम्॥<br />
                        <span style={{ fontSize: '18px' }}>(भर्तृहरि नीतिशतकम्)</span>
                    </div>
                    <div className="shloka-meaning">
                        पुण्यात्मा र महान् व्यक्तिहरूको सधैं जय हुन्छ, जसको 'यश' (कीर्ति) रूपी शरीरलाई कहिल्यै बुढ्यौली (जरा) र मृत्युको डर हुँदैन। भौतिक शरीर मरे पनि उनीहरूको नाम सधैं अमर रहन्छ।
                    </div>
                </div>
            </div>

            <main className="content-wrapper" ref={contentRef}>
                {/* Language Edition Switcher */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px', padding: '6px', backgroundColor: 'rgba(140,120,83,0.08)', borderRadius: '12px', border: '1px solid rgba(140,120,83,0.2)', width: 'fit-content' }}>
                    {[
                        { id: 'english', label: 'English Edition' },
                        { id: 'nepali', label: 'मूल नेपाली श्रद्धाञ्जली (Nepali)' },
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
                                backgroundColor: readingMode === tab.id ? '#8C7853' : 'transparent',
                                color: readingMode === tab.id ? '#fff' : '#333',
                                transition: 'all 0.2s ease'
                            }}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Comprehensive English Memorial Biography */}
                {readingMode === 'english' && (
                <section aria-label="English Memorial Biography" style={{ marginBottom: '48px', padding: '32px', background: '#FAF9F6', borderRadius: '16px', border: '1px solid rgba(140, 120, 83, 0.22)' }}>
                    <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#8C7853', marginBottom: '10px' }}>
                        English Memorial Biography • By Dr. Tilak Sarmah
                    </div>
                    <h2 className="sub-heading" style={{ marginTop: 0 }}>Honoring Padma Shri Geeta Upadhyay ("Didi")</h2>
                    <p className="memorial-paragraph">
                        Among the luminaries who enriched Indian Nepali literature from Assam, <strong>Geeta Upadhyay</strong>—affectionately called <em>"Didi"</em> across generations—holds a singular place. Born on February 14, 1939, in Gangmouthan (then Darrang, now Biswanath district, Assam), she was the granddaughter of freedom fighter and social reformer Chhabilal Upadhyaya and daughter of scholar-translator Tanknath Upadhyaya and Bhagirathi Devi.
                    </p>
                    <p className="memorial-paragraph">
                        At a time when higher education for young women was rare, her family encouraged her scholarly ambitions. After completing matriculation at Behali High School (1955) and graduating from Handique Girls' College, Guwahati (1959), she earned her Master's degree in Political Science in 1964—becoming the <strong>first woman from Assam's Gorkha community to achieve a postgraduate degree</strong>. In 1965, she joined Sibsagar College, teaching Political Science for 34 years until retiring as Head of Department in 1999.
                    </p>

                    <h3 className="sub-heading">Literary Works &amp; Translations Between Assamese and Nepali</h3>
                    <p className="memorial-paragraph">
                        Geeta Upadhyay built a lifelong literary bridge connecting Assamese, Nepali, and world literature. Her acclaimed original Nepali works include the historical novel <em>Janmabhumi Mero Swadesh</em> (2013)—prescribed in Gauhati University's curriculum and translated into English by Sarita Sharma as <em>Swadesh – My Motherland</em>—alongside <em>Jivanlai Farkera Herda</em> (2018), <em>Kathanjali</em> (2005), <em>Mahapurush Shankardev</em> (2003), and <em>Aama Ma First Bhayen</em> (1997). In Assamese, she authored works including <em>Ma Moi First Holon</em> and <em>Subhashit Batah</em>.
                    </p>
                    <p className="memorial-paragraph">
                        She translated iconic Assamese works such as Jyotiprasad Agarwala's <em>Karengar Ligiri</em> (<em>Darbarki Susare</em>) and Nirupama Borgohain's <em>Abhiyatri</em> (<em>Abhivyakti</em>) into Nepali, and brought classics like Bhanubhakta's <em>Ramayana</em> and Laxmiprasad Devkota's <em>Muna Madan</em> into Assamese. Most memorably, her Assamese and Nepali translations of <strong>The Diary of Anne Frank</strong>—discovered by Dr. Tilak Sarmah years ago in the library of Tyagbir Hem Baruah College—introduced regional readers to one of the twentieth century's most profound human testimonies.
                    </p>

                    <h3 className="sub-heading">National Honors &amp; Personal Remembrance</h3>
                    <p className="memorial-paragraph">
                        Her extraordinary service earned the <strong>Sahitya Akademi Translation Prize (2012)</strong>, the <strong>Sahitya Akademi Award (2016)</strong> for <em>Janmabhumi Mero Swadesh</em>, recognition on <strong>Femina's Fab List (2025)</strong>, the Government of India's <strong>Padma Shri (2025)</strong>, and Assam's <strong>Sati Sadhani Award (2026)</strong>. She also served on the Management Board of Tezpur University and led Nepali Sahitya Parishad (Assam), Bharatiya Gorkha Parisangh (Assam), and Asam Lekhika Samiti.
                    </p>
                    <p className="memorial-paragraph">
                        Dr. Tilak Sarmah recalls visiting her Tezpur home in 2020 during the pandemic, speaking respectfully from a distance while hoping to bring college students to meet her once times grew safer. Sadly, on the evening of <strong>July 13, 2026</strong>—the very birth anniversary of Adikavi Bhanubhakta Acharya—news of her passing stunned Assam's literary world. Her life remains a beacon of scholarship, courage, and cultural harmony.
                    </p>
                </section>
                )}

                {readingMode === 'hindi' && (
                <section aria-label="Hindi Memorial Biography" style={{ marginBottom: '48px', padding: '32px', background: '#FAF9F6', borderRadius: '16px', border: '1px solid rgba(140, 120, 83, 0.22)' }}>
                    <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#8C7853', marginBottom: '10px' }}>
                        हिन्दी स्मृति जीवनी • लेखक: डॉ. तिलक शर्मा
                    </div>
                    <h2 className="sub-heading" style={{ marginTop: 0 }}>पद्मश्री गीता उपाध्याय ('दीदी') की पुण्य स्मृति में</h2>
                    <p className="memorial-paragraph">भारतीय नेपाली साहित्य और असम की सांस्कृतिक धारा में 'दीदी' के नाम से स्नेहपूर्ण स्थान रखने वाली <strong>गीता उपाध्याय</strong> का जन्म 14 फरवरी 1939 को विश्वनाथ जिले के गंगामौथान में हुआ था। वे स्वतंत्रता सेनानी छबिलाल उपाध्याय की पौत्री तथा साहित्यकार टंकनाथ उपाध्याय व भागीरथी देवी की सुपुत्री थीं।</p>
                    <p className="memorial-paragraph">1959 में हेण्डिक गर्ल्स कॉलेज से स्नातक और 1964 में राजनीति विज्ञान में एम.ए. कर वे असम के गोर्खा समुदाय से स्नातकोत्तर उपाधि पाने वाली प्रथम महिला बनीं। सन् 1965 से 1999 तक 34 वर्षों तक उन्होंने शिवसागर कॉलेज में राजनीति विज्ञान पढ़ाया और विभागाध्यक्ष पद से सेवानिवृत्त हुईं।</p>
                    <h3 className="sub-heading">साहित्यिक अवदान एवं राष्ट्रीय सम्मान</h3>
                    <p className="memorial-paragraph">उनका ऐतिहासिक उपन्यास <em>'जन्मभूमि मेरो स्वदेश'</em> (2013) गुवाहाटी विश्वविद्यालय के पाठ्यक्रम में शामिल है और इसे 2016 में <strong>साहित्य अकादेमी पुरस्कार</strong> प्राप्त हुआ। विश्वप्रसिद्ध कृति <em>'द डायरी ऑफ एनी फ्रैंक'</em> का असमिया एवं नेपाली में अनुवाद कर उन्होंने क्षेत्रीय पाठकों को विश्व साहित्य से जोड़ा। उन्हें <strong>साहित्य अकादेमी अनुवाद पुरस्कार (2012)</strong>, <strong>पद्मश्री (2025)</strong> और <strong>सती साधनी पुरस्कार (2026)</strong> से सम्मानित किया गया। 13 जुलाई 2026 (भानु जयन्ती) को उनके महाप्रयाण से साहित्य जगत अपूरणीय क्षति से शोकसंतप्त है।</p>
                </section>
                )}

                {readingMode === 'nepali' && (
                <div>
                <h3 className="sub-heading" style={{ marginTop: 0 }}>मूल नेपाली श्रद्धाञ्जली • Original Nepali Memorial</h3>
                <p className="memorial-paragraph">
                    भारतीय नेपाली साहित्यमा असमको योगदान अत्यन्त महत्त्वपूर्ण मानिन्छ। यस योगदानलाई समृद्ध बनाउने स्रष्टाहरूमध्ये गीता उपाध्यायको स्थान विशिष्ट छ। शिक्षाविद्, साहित्यकार र अनुवादकका रूपमा नेपाली तथा असमिया साहित्यलाई एकअर्कासँग जोड्ने सेतुको रूपमा गीता उपाध्यायलाई चिनिन्छ। अङ्ग्रेजी तथा भारतीय साहित्यद्वारा भाषा, संस्कृति र समाजबीच आपसी सद्भाव विस्तार गर्नु उहाँको साहित्यिक यात्राको प्रमुख विशेषता हो।
                </p>

                <img src="/aaa.jpeg" alt="Geeta Upadhyay" className="photo-right" />
                <p className="memorial-paragraph">
                    समाजमा 'दिदी' विशेषणले परिचित गीता उपाध्यायको जन्म १४ फेब्रुअरी १९३९ मा असम राज्य अन्तर्गत तत्कालीन दरङ (हाल बिश्वनाथ) जिल्लाको गङ्गामौथानमा भएको हो। उहाँ स्वतन्त्रता सेनानी तथा समाजसेवी छबिलाल उपाध्यायकी नातिनी तथा साहित्यकार अनुवादक टंकनाथ उपाध्याय र माता भागीरथी देवीकी सुपुत्री हुनुहुन्छ। समसामयिक देशको परिस्थिति र सामाजिक, पारिवारिक वातावरणले उहाँको बाल्यकाल व्यक्तित्व निर्माणमा गहिरो प्रभाव पारेको थियो।
                </p>

                <img src="/bbb.jpeg" alt="Education" className="photo-left" />
                <p className="memorial-paragraph">
                    गीता उपाध्यायले आफ्नो प्रारम्भिक शिक्षा गङ्गामौथान बालिका प्राथमिक विद्यालयबाट सुरु गर्नुभयो। त्यसपछि सन् १९५५ मा बिहाली हाई स्कूलबाट मेट्रिक (HSLC) परीक्षा उत्तीर्ण हुनुभयो। त्यसबेला छोरी-चेली लाई उच्चशिक्षा दिने परम्परा थिएन। शिक्षित परिवारमा जन्मिएकी दिदीलाई उच्चशिक्षा लिन घर परिवारले उत्साहित गर्छन्। यसरी दिदीको उच्चशिक्षाको यात्रा अघि बढ्दै जान्छ।
                </p>

                <p className="memorial-paragraph">
                    उच्च शिक्षाका लागि गुवाहाटीको हेण्डिक गर्ल्स कलेजमा नाम भर्ना गर्नु हुन्छ। उच्चतर माध्यमिक शिक्षा पछि सन् १९५९ मा कला संकायमा राजनीति विज्ञान विषय लिएर बी.ए.को उपाधि प्राप्त गर्नु हुन्छ। त्यसपछि सन् १९६४ मा राजनीतिशास्त्रमा स्नातकोत्तर (एम.ए.) उपाधि हासिल गर्नुभयो। असमका गोर्खा समुदायबाट स्नातकोत्तर उपाधि प्राप्त गर्ने पहिलो महिलाका रूपमा उहाँले इतिहास रच्नु भएको छ। यो उपलब्धिले त्यस समयको सामाजिक तथा शैक्षिक परिवेशमा नारी शिक्षाको महत्त्वलाई नयाँ उचाइमा पुर्याएको छ। साथै भावी पिँढीका लागि कर्म प्रेरणाको स्रोत बन्नु भएको छ।
                </p>

                <img src="/ccc.jpeg" alt="Teaching" className="photo-right" />
                <p className="memorial-paragraph">
                    सन् १९६५ मा उहाँ Sibsagar College मा राजनीतिशास्त्रकी प्राध्यापिकाको रूपमा नियुक्त हुनुहुन्छ। शिक्षण पेसालाई जीवनको प्रमुख कर्मक्षेत्र बनाउँदै उहाँले ३४ बर्षको लामो समयसम्म महाविद्यालयमा राजनीतिशास्त्र अध्यापन गर्नुहुन्छ। अध्ययन र अध्यापनको लामो यात्रा पछि सन् १९९९ मा विभाग प्रमुख भएर अवकाश लिनुहुन्छ। एक सक्षम शिक्षिकाका रूपमा उहाँले हजारौँ विद्यार्थीलाई ज्ञान, अनुशासन र सामाजिक उत्तरदायित्वको भावना विकास गर्न समाजका नवयुवाहरुलाई प्रेरणा दिनुभयो। बहुआयामिक प्रतिभाले शिक्षण, साहित्य सिर्जना र अनुवादलाई निरन्तरता दिँदै अघि बढ्नु भयो।
                </p>

                <img src="/ddd.jpeg" alt="Literature" className="photo-left" />
                <p className="memorial-paragraph">
                    साहित्यका क्षेत्रमा गीता उपाध्यायले उपन्यास, आत्मकथा, निबन्ध, बालसाहित्य, यात्रा–वृत्तान्त तथा अनुवादका माध्यमबाट हाम्रो समाजलाई उल्लेखनीय योगदान दिनु भएको छ। असमका प्रख्यात साहित्यकार रूपकुँवर ज्योतिप्रसाद अग्रवालद्वारा लिखित प्रसिद्ध नाटक ‘कारेङ्गर लिगिरी’ लाई नेपालीमा ‘दरबारकी सुसारे’ शीर्षकमा अनुवाद गर्नुभयो। त्यसैगरी असमिया साहित्यकार निरुपमा बरगोहाइको चर्चित उपन्यास ‘अभियात्री’ लाई नेपालीमा ‘अभिव्यक्ति’ शीर्षकमा अनुवाद गर्नुभएको छ। उहाँका रचनाहरूमा मातृभूमिप्रतिको प्रेम, सांस्कृतिक पहिचान, सामाजिक यथार्थ, नारी चेतना तथा मानवीय मूल्यहरूको प्रभावशाली अभिव्यक्ति पाइन्छ। उहाँको चर्चित उपन्यास ‘जन्मभूमि मेरो स्वदेश’ र आत्मकथा ‘जीवनलाई फर्केर हेर्दा’ नेपाली साहित्यका महत्त्वपूर्ण कृतिका रूपमा मानिन्छन्।
                </p>

                <p className="memorial-paragraph">
                    गुवाहाटी विश्वविद्यालयमा उहाँको जन्मभूमि मेरो स्वदेश उपन्यास पाठ्यक्रममा अन्तर्भुक्त गरिएको छ। यो उपन्यास आफ्नो हजुरबुबा छविलाल उपाध्यायको सामाजिक चरित्रलाई झल्काउँदै गोर्खाली समाजको एउटा ऐतिहासिक दस्तावेजलाई प्रस्तुत गरिएको छ। उच्चतर माध्यमिक शिक्षा संसद अन्तर्गत उहाँको कथा 'मातृत्व' पाठ्यक्रममा अन्तर्भुक्त छ। त्यस्तै अन्य विश्वविद्यालयमा पनि उनकाे परिचय सहित रचनाहरू पाठ्यक्रममा अन्तर्भुक्त छन्। भाषा ज्ञानको दृष्टिले गीता दिदीको असमीया नेपाली अंग्रेजी हिन्दी बङ्गाली आदि विभिन्न भाषाहरूमा ज्ञान थियो। विशेष गरेर उहाँले धेरै असमीया तथा नेपाली भाषामा रचनाहरू लेखन र सम्पादना पनि गर्नुभएको छ।
                </p>

                <img src="/eee.jpeg" alt="Books" className="photo-center" />

                <h3 className="sub-heading">उहाँका केही उल्लेखनीय रचनाहरु</h3>
                <p className="memorial-paragraph"><strong>नेपाली भाषामा मौलिक कृतिहरू:</strong> आमा मा फर्स्ट भएँ (बाल उपन्यास, १९९७), महापुरुष शङ्करदेव : जीवन र कर्म (जीवनी, २००३), मन्दाकिनी र अलकानन्दाको तिरैतिर बद्री - केदारसम्म (यात्रा स्मरण २००३), कथाञ्जली (कथासङ्ग्रह, २००५), जन्मभूमि मेरो स्वदेश (उपन्यास, २०१३), जीवनलाई फर्केर हेर्दा (आत्मकथा, २०१८)</p>
                <p className="memorial-paragraph"><strong>असमिया भाषामा मौलिक कृतिहरू:</strong> মা মই ফাৰ্ষ্ট হ'লোঁ (मा म प्रथम भए)(बाल उपन्यास, १९९७), নেপাল দেশৰ লোককথা (नेपाल देशको लोककथा) (कथासङ्ग्रह, २००१), সুবাসিত বতাহ (सुभाषित बतास) (कथासङ्ग्रह, २००५), मोर आई মোর जनमभूमि (२०१७)</p>
                <p className="memorial-paragraph"><strong>नेपाली भाषामा अनूदित कृतिहरू:</strong> एन फ्राङ्कको डायरी (डायरी, १९७२), दरबारकी सुसारे (नाटक, २००८), अभिव्यक्ति (उपन्यास, २०१०)</p>
                <p className="memorial-paragraph"><strong>असमिया भाषामा अनूदित कृतिहरू:</strong> Anne Frank Diary (डायरी, १९७५; अनुवादक: गीता उपाध्याय र बासन्ती लस्कर), भानुभक्तको रामायण (महाकाव्य, १९८७), कला सुरुज (उपन्यास, १९९८), मुनामदन (खण्डकाव्य, २०००), थलुवा सन्तान (उपन्यास, २००३), নিজ অভিব্যক্তিৰ দাপোনত কৰ্মবীৰ ধন বাহাদুৰ সোনাৰ (आत्मकथा, २००८), आनन्दी गोपाल (उपन्यास, मराठीबाट असमीया २००८)।</p>
                <p className="memorial-paragraph">सन् २०२१ मा जन्मभूमि मेरो स्वदेश उपन्यासलाई सरिता शर्माले अङ्ग्रेजीमा Swadesh - My Motherland नामले अनुवाद गरेकी छन्।</p>

                <h3 className="sub-heading">अनुवाद र एनी फ्र्याङ्कको डायरी</h3>
                <img src="/fff.jpeg" alt="Translation" className="photo-right" />
                <p className="memorial-paragraph">
                    गीता दिदीको अनुवाद साहित्यमा योगदान उल्लेखनीय छ। विश्वप्रसिद्ध कृति ‘The Diary of Anne Frank’ लाई असमिया भाषामा अनुवाद गरेर भारतीय साहित्य इतिहासमा ठूलो गुण लगाउनु भएको छ। महायुद्धकालीन समयका अन्तर्राष्ट्रिय सत्य र ऐतिहासिक घटना युक्त विश्व साहित्यलाई स्थानीय पाठकमाझ पुर्याउने महत्त्वपूर्ण कार्य गर्नुभएको छ। उल्लेखनीय के छ भने दिदीले अनुवाद गरेको उक्त पुस्तक त्यागवीर हेमबरुवा महाविद्यालयको पुस्तकालयमा पढ्ने मौका पाएको थिएँ। म आफैलाई धन्य मान्छु, असमीया भाषामा लेखिएको यस पुस्तकले नयाँ तथ्य र ज्ञानले मुग्ध पारेको थियो। यसका केही प्रसङ्ग यहाँ साझा गर्दैछु -
                </p>

                <p className="memorial-paragraph">
                    एनी फ्र्याङ्कको डायरीमा विश्वप्रसिद्ध आत्मकथा लुकेको छ। द्वितीय विश्वयुद्धका समयमा नाजी शासनको अत्याचारबाट बच्नका लागि एनी फ्र्याङ्क र उनका परिवारले करिब दुई वर्षसम्म एउटा अन्धकार गोदाम भित्र लुकेर जीवन बिताएको थिए। उनीहरूले भोगेका संघर्ष, आशा, भावना, डर , त्रास आदि अनुभवहरूको अत्यन्त यथार्थ र मार्मिक वर्णन गरिएको छ।
                </p>

                <img src="/ggg.jpeg" alt="Anne Frank Diary Translation" className="photo-left" />
                <p className="memorial-paragraph">
                    एनी फ्र्याङ्क एक यहूदी किशोरी थिइन्। उनको जन्म १२ जुन १९२९ मा जर्मनीको फ्राङ्कफर्ट शहरमा भएको थियो। एडोल्फ हिटलरको नेतृत्वमा नाजी शासनद्वारा यहूदीहरूमाथि बढ्दो दमन र अत्याचारका कारण मानिसहरु जर्मन छाड़ेर भागी रहेका थिए। सन् १९४२ मा नाजीहरूले यहूदीहरूलाई पक्राउ गरी यातना शिविरमा राखेर यातना दिने गर्थे। एनी फ्र्याङ्कको परिवार आफ्नो ज्यान जोगाउन सन् १९३३ मा जर्मनी छोडेर नेदरल्यान्ड्सको एम्स्टर्डम शहरमा बसाइँ सरेका थिए। एम्स्टर्डमस्थित एउटा गोप्य गोदाम घरमा कसैको अलिकति सहायताले लुक्ने ठाउँ भेटे। त्यहीँ लुकेर बसेका बेला एनीले आफ्नो दैनिक जीवन, सपना, पीडा र अनुभूतिहरू डायरीमा लेखेकी थिइन्, जुन पछि "एनी फ्र्याङ्कको डायरी" का रूपमा विश्वभर प्रसिद्ध भयो।
                </p>

                <p className="memorial-paragraph">
                    एनी फ्र्याङ्कको डायरीका मुख्य विशषता उल्लेखनीय छ - एनी फ्र्याङ्कले आफ्नो १३औँ जन्मदिन (१२ जुन १९४२) को अवसरमा उपहारस्वरूप यो डायरी प्राप्त गरेकी थिइन्। त्यस डायरीको नाम 'किट्टी' राखेकी थिइन्। त्यसलाई काल्पनिक साथी मान्दै साथीलाई सम्बोधन गर्दै पत्रको शैलीमा दैनिक डर र त्रासले भरिएका सत्य मनका अनुभव, भावना र विचारहरू यस डायरीमा लेख्न थालिन्। एम्स्टर्डम स्थित एउटा गभीर अन्धकारमय बन्द गोप्य कोठामा एनी र उनको परिवार जुलाई १९४२ देखि अगस्ट १९४४ सम्म लुकेर बसेका थिए। यस अवधिमा उनले किशोरकालका अनुभूति, भविष्यप्रतिको आशा, युद्धको त्रास, डर र मानव जीवनका विविध पक्षहरू डायरीमा लेख्दै गईन।
                </p>

                <p className="memorial-paragraph">
                    तर दुःखको कुरा एकदिन ४ अगस्ट १९४४ मा नाजीहरूले उनीहरूको गोप्य आश्रयस्थल पत्ता लगाए। एनी फ्र्याङ्क र परिवारलाई पक्राउ गरी Concentration Camp मा लिएर गए। सन् १९४५ मा 'टाइफस' रोगका कारण १५ वर्षको उमेरमा एनीको दुःखद निधन भयो। आफ्नो पिता मात्रै जीवित रहन्छन्। परिवारका सबै सदस्यको मृत्यु हुन्छ।
                </p>

                <p className="memorial-paragraph">
                    युद्धपछि एनीका पिता ओट्टो फ्र्याङ्क मात्र जीवित रहे। उनले एनीको डायरी सुरक्षित अवस्थामा भेटे। एनीको लेखिका बन्ने चाहना पूरा गर्ने उद्देश्यले पिताले सन् १९४७ मा यो डायरी प्रकाशित गरे। यस पुस्तकको ऐतिहासिक महत्व रहेको छ। आज ‘एनी फ्र्याङ्कको डायरी’ दोस्रो विश्वयुद्ध र Holocaust होलोकास्ट (यहूदीहरूको नरसंहार) सम्बन्धी सबैभन्दा महत्त्वपूर्ण ऐतिहासिक दस्तावेज मध्ये एक मानिन्छ। यसले युद्धको विभीषिका, मानव अधिकारको महत्त्व, स्वतन्त्रताको मूल्य र शान्तिको आवश्यकता अत्यन्त मार्मिक रूपमा प्रस्तुत गर्दछ।
                </p>

                <h3 className="sub-heading">सम्मान र पुरस्कार</h3>
                <p className="memorial-paragraph">गीता दिदीले लेख्नु अथवा अनुदित गर्नुभएका प्रत्येक रचनाको एउटा विशेष तात्पर्य रहेको हुन्छ। दिदीले रचना गर्नुभएको नेपाली र असमिया साहित्यबीचको अन्तरसम्बन्धलाई सुदृढ बनाउन उहाँले अनेक अनुवाद तथा साहित्यिक गतिविधिमा सक्रिय भूमिका निर्वाह गरि आउनुभएको छ। दिदीका रचनाहरूमा जिज्ञासा र सन्देशहरू पर्याप्त पाईन्छ। अनि उनका रचनाका विशेषताहरु उल्लेखनीय छन् -</p>
                <ul className="memorial-list">
                    <li>नेपाली र असमिया संस्कृतिबीचको समन्वय।</li>
                    <li>इतिहास र सामाजिक यथार्थको जीवन्त चित्रण</li>
                    <li>नारी सबलीकरण र मानवीय संवेदना प्रकट।</li>
                    <li>राष्ट्रिय एकता, सहिष्णुता र सांस्कृतिक सद्भावको सन्देश।</li>
                    <li>सरल, प्रवाहपूर्ण र अनुसन्धानमूलक लेखनशैली।</li>
                </ul>

                <img src="/hhh.jpeg" alt="Awards" className="photo-right" />
                <p className="memorial-paragraph">
                    दिदीको साहित्यिक योगदानलाई राष्ट्रिय सम्मानहरूले उच्च मूल्याङ्कन गरेको बुझिन्छ। सन् २०१६ मा ‘जन्मभूमि मेरो स्वदेश’ ऐतिहासिक घटनामा आधारित उपन्यासका लागि साहित्य अकादेमी पुरस्कार प्राप्त गर्नु उहाँको साहित्यिक यात्राको महत्त्वपूर्ण उपलब्धि हो। त्यसैगरी सन् २०२५ मा भारत सरकारले साहित्य र शिक्षाको क्षेत्रमा पुर्याएको विशिष्ट योगदानको कदर गर्दै उहाँलाई पद्मश्री सम्मान प्रदान गरेको छ।
                </p>

                <p className="memorial-paragraph">
                    पद्मश्री (स्थापना २ जनवरी १९५४)भारत गणराज्यको चौथो सर्वोच्च नागरिक सम्मान हो। यो सम्मान भारत रत्न, पद्म विभूषण र पद्म भूषणपछि चौथो स्थानमा पर्दछ। कला, शिक्षा, उद्योग, साहित्य, विज्ञान, अभिनय, चिकित्सा, समाजसेवा, सार्वजनिक जीवनलगायत विभिन्न क्षेत्रमा उल्लेखनीय र विशिष्ट योगदान पुर्याउने व्यक्तिहरूलाई सम्मानित गर्ने उद्देश्यले भारत सरकारले यो पुरस्कार प्रदान गर्दछ। हरेक वर्ष गणतन्त्र दिवस (२६ जनवरी) को अवसरमा भारत सरकारले पद्मश्री पुरस्कार घोषणा गर्छ। यो सम्मान राष्ट्र र समाजको उन्नतिमा असाधारण योगदान दिएका व्यक्तिहरूलाई उनीहरूको सेवाको कदरस्वरूप प्रदान गरिन्छ। यो सम्मानले उहाँको व्यक्तिगत सफलताका साथै भारतीय गोर्खाली समाजमा नेपाली साहित्यको गौरवलाई पनि उजागर गरेको छ।
                </p>

                <p className="memorial-paragraph">
                    गीता दिदीले पनि धेरै कठिनाइहरूको सामना गर्दै उहाँले उच्च शिक्षा हासिल गर्नुभयो, साहित्य सिर्जना गर्नुभयो, अनुवादका माध्यमबाट नेपाली र असमिया साहित्यलाई समृद्ध बनाउनुभयो र त्यसैले पद्मश्री जस्तो प्रतिष्ठित राष्ट्रिय सम्मान प्राप्त गर्न सफल हुनुभयो।
                </p>

                <p className="memorial-paragraph">
                    फेमिना (Femina) भारतको एक प्रसिद्ध महिला पत्रिका हो। यसले हरेक वर्ष "Fab List" प्रकाशित गर्ने गर्छ। यस पत्रिकाले आफ्नो सूचीमा मेहनत, संघर्ष गरेर प्रतिष्ठा पाउने नारी शक्तिलाई समावेश गरि आएको छ। गीता दिदीले पनि जीवनभर शिक्षा, साहित्य र समाजसेवामा निरन्तर योगदान दिई आउनु भएको छ। त्यसैको कारण उहाँलाई यस पत्रिकाको चयन समितिले स्थान दिएर यो सम्मान प्रदान गरेको छ। पारुल कर्णले एउटा पोस्टमा गीता उपाध्यायको बारेमा - Our Fab List showcases women who have worked hard, endured, and overcome struggles to have a fabulous 2025. भनेर उल्लेख गरेकी छिन् ।
                </p>

                <p className="memorial-paragraph"><strong>उहाँले विभिन्न समयमा पाउनुभएको सम्मान पुरस्कारहरू :-</strong> पद्मप्रसाद ढुङ्गाना पुरस्कार (२००१), असम सरकारद्वारा साहित्यिक पेन्सन (२००३), साहित्य अकादेमी कार्यक्रम From My Window (२००७), पारिजात मैत्री सम्मान (२००७), अभि–जमान स्मृति पुरस्कार (२००८), फूलचन्द खण्डेलवाल पुरस्कार (२००९), महाकवि देवकोटा शताब्दी सम्मान (२०१०), लालमान सञ्चरणी पुरस्कार (२०१०), प्रवीण सैकिया साहित्य पुरस्कार (२०११), भानु सम्मान (२०११), साहित्य अकादेमी अनुवाद पुरस्कार (२०१२), साहित्य अकादेमी Meet the Author कार्यक्रम (२०१५), साहित्य अकादेमी पुरस्कार (२०१६)।</p>

                <h3 className="sub-heading">अन्तिम सम्झना र प्रेरणा</h3>
                <p className="memorial-paragraph">
                    गीता दिदीले Central University तेजपुर विश्वविद्यालय Tezpur University को व्यवस्थापन बोर्डमा पनि सक्रिय सदस्यका रूपमा कार्य निर्वाह गर्नुभयो। समसामयिक गतिविधिमा पनि सचेत रहने दिदी शिक्षण कार्यका अतिरिक्त सामाजिक तथा साहित्यिक संस्थाहरूमा सक्रिय भई कार्य गर्नु भएको छ। उहाँले असमका गोर्खा समाजको भाषा संस्कृतिलाई जगेड़ा गर्ने नेपाली साहित्य परिषद् (असम) को अध्यक्ष रहेर कार्य निर्वाह गर्नुभएको छ। त्यसरी नै भारतव्यापी फैलिएको गोर्खाहरूको संगठन भारतीय गोर्खा परिसंघ (असम शाखा) को अध्यक्षका रूपमा दायित्वभार निभाउनु भएको छ।
                </p>

                <p className="memorial-paragraph">
                    विशेष गरी अनुवाद साहित्य मार्फत उहाँले नेपाली र असमिया भाषिक समुदायबीच साहित्यिक तथा सांस्कृतिक आदान–प्रदान, र आपसी सद्भाव अभिवृद्धि गर्ने कार्यले दुई समाज बीच सेतु निर्माण गरेको छ।
                </p>

                <p className="memorial-paragraph">
                    गीता दिदीको जीवन आदर्श अनन्य छ। दिदीले असमको वौद्धिक नारी मन्च असम लेखिका समितिकी अध्यक्ष भएर बृहत समाजलाई नेतृत्व दिनु भएको छ। उहाँको जीवन आदर्श र शिक्षा, साहित्य र संस्कृतिक योगदान समाजको दृष्टान्त बनेको छ। उहाँका कृतिहरूले नेपाली र असमिया भाषिक समुदायबीच आत्मीयता, सांस्कृतिक सह सम्बन्ध र सम्मानको भावना जगाएका छन्।
                </p>

                <img src="/iii.jpeg" alt="Legacy" className="photo-center" />

                <p className="memorial-paragraph">
                    हालैमा असम सरकारले असमको साहित्य तथा सांस्कृतिक परम्परालाई आजीवन समर्पणद्वारा समृद्ध तुल्याएकोमा गीता उपाध्याय दिदीलाई सती साधनी पुरस्कार–२०२६ प्रदान गरेको छ। साथै यस खुसीको अवसरमा हार्दिक बधाई तथा शुभकामना व्यक्त गरेको छ। साहित्यको क्षेत्रमा उहाँले पुर्याउनुभएको असाधारण योगदानको सम्मानस्वरूप यो प्रतिष्ठित पुरस्कार प्रदान गरिएको हो।
                </p>

                <p className="memorial-paragraph">
                    दिदीले साहित्य, संस्कृति मार्फत राष्ट्रिय तथा अन्तर्राष्ट्रिय स्तरमा समन्वय राख्न सफल हुनुभएको छ। उहाँको लेखनले क्षेत्रीय समाज बीच सम्बन्ध जोड्ने पुलको काम गरेको छ। अनुवाद र सामाजिक सेवामा उहाँको योगदान भावी पुस्ताका लागि प्रेरणाको स्रोत बनेको छ। उहाँको जीवन मातृभाषाप्रति समर्पणको उत्कृष्ट उदाहरण हो। उहाँको प्रेरणादायी जीवनयात्रासँग हाम्रा भावी पिढी विद्यालय महाविद्यालयका छात्र छात्रा युवा पीढ़ी परिचित हुनु अत्यन्त जरुरी छ।
                </p>
                
                <p className="memorial-paragraph">
                    उहाँको जीवन, साहित्यिक योगदान र सामाजिक दृष्टिकोणमाथि अझ व्यापक अनुसन्धान र समालोचनात्मक अध्ययन हुन आवश्यक छ। त्यसैले उहाँलाई भारतीय नेपाली साहित्यकी एक विशिष्ट स्रष्टा, कुशल अनुवादक र प्रेरणादायी शिक्षाविद्का रूपमा सदैव स्मरण गरिनेछ।
                </p>

                <p className="memorial-paragraph">
                    दिदीलाई सन् २०२०मा तेजपुर चानमारी घरमा भेट्न गएको थिए। कोरोनाको कारणले दिदी आफैलाई खुबै आइसोलेटेड बनाएर राख्नुभएको थियो। मेरो जिज्ञासा थियो महाविद्यालयका विद्यार्थीहरु एकपल्ट उहाँसँग भेट गर्ने र भलाकुसारी गर्ने, कोरोनाको बेला आफै आइसोलेटेड बस्नुभएकोले अलिक पछि त्यस्तो मौका मिलाउँला भन्नुभयो। शारीरिक अस्वस्थताको कारणले डिस्टेन्स मेन्टेन गरेर टाढैबाट नै हाम्रो बाताचित भएको थियो। दिदीले आश्वासन दिनुभयो तर फेरि भेट गर्ने मौका परेन। अपर्झट १३ जुलाई दिनभरी भानु जयन्तीको विभिन्न कार्यसूचीमा संलग्न रही उत्सव मनाइरहेको बेला बेलुकी मोबाइलमा समाचार आयो। ९.१० बजे राति आदिकवि भानुभक्त आचार्यको जन्मदिनकै दिन दिदीको देहावसानको शोक समाचार आयो। यस समाचारले असममा बसोबास गर्ने सबै जाति जनगोष्ठीलाई मर्माहत पारेको छ। दिदीको महा- परायणमा हामी सबै शोकाकुल छौँ।
                </p>

                <div className="farewell-block">
                    <p>दिदीको प्रेरणा हामी सबैलाई सधैँ मिलिरहोस् । दिदीको विदेह आत्माले परम शान्ति पाओस्। उहाँप्रति हार्दिक श्रद्धाञ्जली अर्पण गर्दछु।</p>
                    <div className="om-shanti">ॐ शान्तिः शान्तिः शान्तिः।</div>
                </div>
                </div>
                )}

                <div style={{ marginTop: '50px', display: 'flex', gap: '16px', justifyContent: 'center', marginBottom: '40px' }}>
                    <SocialShare elementRef={contentRef} title="हामी सबैकी दिदी: गीता उपाध्यायको स्मृतिमा" />
                    <LikeButton id="geeta-upadhyay" collectionName="shradhanjali" />
                </div>
                <CommentSection id="geeta-upadhyay" collectionName="shradhanjali" />
            </main>
        </div>
    );
};

export default ShradhanjaliGeetaUpadhyay;
