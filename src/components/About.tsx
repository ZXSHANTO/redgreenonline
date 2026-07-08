import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const [progressWidth, setProgressWidth] = useState('0%');
  const { t } = useLanguage();

  useEffect(() => {
    // Graceful delay before animate progress bar
    const timer = setTimeout(() => {
      setProgressWidth('99.9%');
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <div className="section-header-wrapper fade-up-element">
          <span className="section-subtitle-tag"><i className="fa-solid fa-circle-info"></i> {t('WHO WE ARE', 'আমাদের পরিচিতি')}</span>
          <h2 className="section-main-title">{t('Redefining Internet Standards Since 2012', '২০১২ সাল থেকে ইন্টারনেটের সঠিক মানদণ্ড পুনর্নির্ধারণ করছি')}</h2>
          <div className="title-accent-bar"></div>
        </div>

        <div className="about-content-grid">
          {/* About Description & Missions */}
          <div className="about-info-column fade-right-element">
            <p className="about-lead-text">
              {t('Red Green Online is the region’s premier fiber-to-the-home (FTTH) internet provider. We own and maintain our private next-generation network infrastructure, removing middle-men to deliver direct, gigabit speed to residential neighborhoods and business hubs.', 'রেড গ্রিন অনলাইন হলো এই অঞ্চলের অন্যতম শীর্ষস্থানীয় ফাইবার-টু-দ্য-হোম (FTTH) ইন্টারনেট সেবাদাতা। আমরা আমাদের নিজস্ব নেক্সট-জেনারেশন নেটওয়ার্ক অবকাঠামো পরিচালনা করি, যা কোনো মধ্যস্থতাকারী ছাড়াই সরাসরি আবাসিক এবং বাণিজ্যিক এলাকায় গিগাবিট স্পিড নিশ্চিত করে।')}
            </p>
            <p className="about-body-text">
              {t('We started with a single mission: to provide the most reliable, unthrottled internet service backed by local, real human tech support. Today, we supply seamless digital access to thousands of users, powering smart homes, massive corporate networks, and competitive online gaming platforms alike.', 'আমাদের যাত্রা শুরু হয়েছিল একটিমাত্র লক্ষ্য নিয়ে: ২৪/৭ সরাসরি মানুষের মাধ্যমে টেক সাপোর্ট নিশ্চিত করে সবচেয়ে নির্ভরযোগ্য এবং আনথ্রটলড ইন্টারনেট সেবা প্রদান করা। আজ আমরা হাজার হাজার ব্যবহারকারীকে নিরবচ্ছিন্ন ডিজিটাল সেবা দিচ্ছি, যা স্মার্ট হোম, করপোরেট নেটওয়ার্ক এবং অনলাইন গেমিং প্ল্যাটফর্মগুলোকে সমানভাবে সচল রাখছে।')}
            </p>

            <div className="about-bullets-list">
              <div className="bullet-item">
                <div className="bullet-icon"><i className="fa-solid fa-shield-halved"></i></div>
                <div className="bullet-text">
                  <h4>{t('End-to-End Encryption & Security', 'এন্ড-টু-এন্ড এনক্রিপশন ও নিরাপত্তা')}</h4>
                  <p>{t('Enterprise-grade threat protection at the gateway level keeps your private sessions safe.', 'গেটওয়ে লেভেলে এন্টারপ্রাইজ-গ্রেড থ্রেট প্রোটেকশন আপনার ব্যক্তিগত সেশনগুলোকে সম্পূর্ণ নিরাপদ রাখে।')}</p>
                </div>
              </div>
              <div className="bullet-item">
                <div className="bullet-icon"><i className="fa-solid fa-infinity"></i></div>
                <div className="bullet-text">
                  <h4>{t('Truly Unlimited Bandwidth', 'সত্যিকারের আনলিমিটেড ব্যান্ডউইথ')}</h4>
                  <p>{t('Absolutely no data caps, no nighttime limitations, and no hidden fair usage policies.', 'কোনো ডাটা ক্যাপ নেই, রাতে স্পিড কমানোর ঝামেলা নেই এবং কোনো লুকানো ফেয়ার ইউজ পলিসি নেই।')}</p>
                </div>
              </div>
              <div className="bullet-item">
                <div className="bullet-icon"><i className="fa-solid fa-headset"></i></div>
                <div className="bullet-text">
                  <h4>{t('24/7/365 On-Demand Assistance', '২৪/৭/৩৬৫ সার্বক্ষণিক কাস্টমার সাপোর্ট')}</h4>
                  <p>{t('Direct access to our certified local network engineer helpdesk, anytime you need us.', 'আমাদের অভিজ্ঞ নেটওয়ার্ক ইঞ্জিনিয়ারদের সাপোর্ট ডেস্কে সরাসরি যোগাযোগের সুবিধা, যখনই প্রয়োজন।')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Fiber Cable & Tech Visual Card */}
          <div className="about-tech-visual-column fade-left-element">
            <div className="tech-showcase-container">
              <div className="pulse-ring-outer"></div>
              <div className="pulse-ring-inner"></div>
              <div className="tech-main-card">
                <div className="card-logo-overlay">
                  <span className="badge-dot-green animate-flicker"></span> {t('Direct Network Node', 'সরাসরি নেটওয়ার্ক নোড')}
                </div>
                <h3>{t('The Pure Glass-Fiber Advantage', 'পিওর গ্লাস-ফাইবার এর সুবিধা')}</h3>
                <p>{t('Standard copper wiring degrades data using electric pulses. Our pure glass-core cables transmit data via pulses of pure light, ensuring near zero packet loss across infinite distances.', 'সাধারণ তামার তার বৈদ্যুতিক পালসের মাধ্যমে ডাটা আদান-প্রদান করে যার গতি কমে যায়। আমাদের পিওর গ্লাস-কোর ক্যাবল আলোর পালসের মাধ্যমে ডাটা ট্রান্সমিট করে, যা প্যাকেট লস শূন্যের কোঠায় নামিয়ে আনে।')}</p>
                
                <div className="tech-specification-grid">
                  <div className="spec-tile">
                    <span className="spec-label">{t('Latency SLA', 'ল্যাটেন্সি SLA')}</span>
                    <span className="spec-detail text-accent">&lt; 5 ms</span>
                  </div>
                  <div className="spec-tile">
                    <span className="spec-label">{t('Line Capacity', 'লাইন ক্যাপাসিটি')}</span>
                    <span className="spec-detail">100 Gbps</span>
                  </div>
                  <div className="spec-tile">
                    <span className="spec-label">{t('Redundancy', 'রেডান্ডেন্সি')}</span>
                    <span className="spec-detail text-secondary">{t('Quad-Path', 'কোয়াড-পাথ')}</span>
                  </div>
                </div>

                <div className="custom-progress-container">
                  <div className="progress-info">
                    <span>{t('Network Resilience Standard', 'নেটওয়ার্ক রেজিলিয়েন্স স্ট্যান্ডার্ড')}</span>
                    <span className="progress-percentage-val">99.9%</span>
                  </div>
                  <div className="progress-bar-track">
                    <div 
                      className="progress-bar-fill" 
                      id="about-resilience-bar"
                      style={{ 
                        width: progressWidth,
                        transition: 'width 1.8s cubic-bezier(0.1, 0.8, 0.2, 1)' 
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
