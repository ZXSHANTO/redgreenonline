import React, { useState } from 'react';
import { handleRipple } from './Header';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const [newsEmail, setNewsEmail] = useState('');
  const [newsStatus, setNewsStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [statusMsg, setStatusMsg] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const email = newsEmail.trim();
    if (!email) return;

    setNewsStatus('loading');
    setStatusMsg(t('Encrypting subscription line...', 'সাবস্ক্রিপশন লাইন তৈরি হচ্ছে...'));

    setTimeout(() => {
      setNewsStatus('success');
      setStatusMsg(t(`Node active! Subscribed with ${email}.`, `সংযোগ সক্রিয় হয়েছে! সাবস্ক্রাইব করা হয়েছে: ${email}`));
      setNewsEmail('');
      
      // Auto clear success text after 5s
      setTimeout(() => {
        setNewsStatus('idle');
        setStatusMsg('');
      }, 5000);
    }, 1000);
  };

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="footer-main">
      <div className="section-container">
        <div className="footer-top-grid">
          {/* Brand Widget Column */}
          <div className="footer-brand fade-up-element">
            <a 
              href="#hero" 
              className="logo-brand" 
              id="footer-logo-brand" 
              aria-label="Red Green Online Home"
              onClick={(e) => handleAnchorClick(e, 'hero')}
              style={{ display: 'inline-block', fontSize: '1.4rem', fontWeight: 800, marginBottom: '1rem', textDecoration: 'none' }}
            >
              <span className="brand-red" style={{ color: '#EF4444' }}>RED</span>
              <span className="brand-green" style={{ color: '#22C55E' }}>GREEN</span>
              <span className="brand-suffix" style={{ color: '#FFFFFF' }}>ONLINE</span>
            </a>
            <p className="footer-desc">
              {t('Red Green Online is a premier fiber ISP offering symmetric, gigabit, pure glass networks directly to residential homes and business terminals. No hidden fees, flat rate billing, real local tech engineers.', 'রেড গ্রিন অনলাইন একটি শীর্ষস্থানীয় ফাইবার ইন্টারনেট সেবাদাতা (ISP), যা সরাসরি আবাসিক ও ব্যবসায়িক প্রতিষ্ঠানে সিমেট্রিক গিগাবিট পিওর গ্লাস নেটওয়ার্ক সেবা প্রদান করে। কোনো গোপন চার্জ নেই, ফ্ল্যাট রেট বিলিং এবং আমাদের রয়েছে দক্ষ নিজস্ব টেকনিক্যাল টিম।')}
            </p>
            <div className="contact-social-links" style={{ marginTop: '1.5rem' }}>
              <a href="#" className="social-circle-btn" aria-label="Red Green Online on Facebook" onClick={handleRipple}><i className="fa-brands fa-facebook-f"></i></a>
              <a href="#" className="social-circle-btn" aria-label="Red Green Online on Twitter" onClick={handleRipple}><i className="fa-brands fa-x-twitter"></i></a>
              <a href="#" className="social-circle-btn" aria-label="Red Green Online on LinkedIn" onClick={handleRipple}><i className="fa-brands fa-linkedin-in"></i></a>
              <a href="#" className="social-circle-btn" aria-label="Red Green Online on Instagram" onClick={handleRipple}><i className="fa-brands fa-instagram"></i></a>
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="footer-links-col fade-up-element">
            <h4 className="footer-col-title">{t('Infrastructure', 'অবকাঠামো')}</h4>
            <div className="footer-links-list">
              <a href="#about" onClick={(e) => handleAnchorClick(e, 'about')}>{t('Symmetric Fiber Core', 'সিমেট্রিক ফাইবার কোর')}</a>
              <a href="#why-choose-us" onClick={(e) => handleAnchorClick(e, 'why-choose-us')}>{t('Optical Networks', 'অপটিক্যাল নেটওয়ার্ক')}</a>
              <a href="#coverage" onClick={(e) => handleAnchorClick(e, 'coverage')}>{t('Active Grid Mapping', 'সক্রিয় গ্রিড ম্যাপিং')}</a>
              <a href="#statistics" onClick={(e) => handleAnchorClick(e, 'statistics')}>{t('Connectivity Nodes', 'কানেক্টিভিটি নোডসমূহ')}</a>
            </div>
          </div>

          {/* Links Column 2 */}
          <div className="footer-links-col fade-up-element">
            <h4 className="footer-col-title">{t('Company', 'প্রতিষ্ঠান')}</h4>
            <div className="footer-links-list">
              <a href="#about" onClick={(e) => handleAnchorClick(e, 'about')}>{t('About Our Story', 'আমাদের গল্প ও পরিচিতি')}</a>
              <a href="#faq" onClick={(e) => handleAnchorClick(e, 'faq')}>{t('Service Level SLA', 'সার্ভিস লেভেল এসএলএ')}</a>
              <a href="#contact" onClick={(e) => handleAnchorClick(e, 'contact')}>{t('Contact Splicers', 'যোগাযোগ ও সহায়তা')}</a>
              <a href="#map-section" onClick={(e) => handleAnchorClick(e, 'map-section')}>{t('Physical Office Location', 'অফিসের অবস্থান')}</a>
            </div>
          </div>

          {/* Interactive Newsletter Subscription Widget Column */}
          <div className="footer-brand fade-up-element">
            <h4 className="footer-col-title">{t('Updates & Offers', 'আপডেট ও অফারসমূহ')}</h4>
            <p className="footer-news-desc">
              {t('Subscribe your email to receive real-time network maintenance alerts, fiber upgrades, and exclusive discount offers.', 'রিয়েল-টাইম নেটওয়ার্ক রক্ষণাবেক্ষণ অ্যালার্ট, ফাইবার আপগ্রেড এবং একচেটিয়া ডিসকাউন্ট অফার পেতে আপনার ইমেল দিয়ে যুক্ত হোন।')}
            </p>
            
            <form id="footer-newsletter-form" className="footer-news-form" onSubmit={handleNewsletterSubmit}>
              <input 
                type="email" 
                id="newsletter-email" 
                placeholder={t('Enter your email address', 'আপনার ইমেল ঠিকানা দিন')}
                required 
                value={newsEmail}
                onChange={(e) => setNewsEmail(e.target.value)}
                aria-label="Newsletter email input"
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  paddingRight: '3.5rem',
                  borderRadius: '10px',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  color: '#FFFFFF',
                  fontSize: '0.9rem'
                }}
              />
              <button 
                type="submit" 
                className="btn-news-submit" 
                id="btn-newsletter-submit"
                onClick={handleRipple}
                style={{
                  position: 'absolute',
                  right: '0.5rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'linear-gradient(135deg, #0066FF, #00C2FF)',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '8px',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'opacity 0.2s'
                }}
              >
                <i className="fa-solid fa-bell"></i>
              </button>
            </form>
            
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.75rem', fontSize: '0.75rem', color: '#94A3B8' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <i className="fa-solid fa-wrench text-accent" style={{ color: '#22C55E' }}></i> {t('Maintenance Alerts', 'রক্ষণাবেক্ষণ অ্যালার্ট')}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <i className="fa-solid fa-tags text-accent" style={{ color: '#22C55E' }}></i> {t('Exclusive Offers', 'একচেটিয়া অফার')}
              </span>
            </div>
            
            {newsStatus !== 'idle' && (
              <span 
                id="newsletter-status" 
                className="newsletter-status-lbl"
                style={{ display: 'block', marginTop: '1rem', fontSize: '0.8rem', color: '#22C55E' }}
                aria-live="polite"
              >
                {newsStatus === 'loading' ? (
                  statusMsg
                ) : (
                  <>
                    <i className="fa-solid fa-circle-check"></i> {t('Subscribed! You will now receive network updates and offers.', 'সাবস্ক্রাইব সম্পন্ন হয়েছে! এখন থেকে আপনি নিয়মিত নেটওয়ার্ক আপডেট ও অফার পাবেন।')}
                  </>
                )}
              </span>
            )}
          </div>
        </div>

        {/* Legal Copyright and Credits Bottom Row */}
        <div className="footer-bottom-bar">
          <p className="copyright-txt" style={{ margin: 0 }}>
            &copy; {new Date().getFullYear()} Red Green Online Inc. {t('All rights reserved.', 'सर्वस्वত্ব সংরক্ষিত।')} {t('Symmetrical Fiber Splicing Core Backbone Networks.', 'সিমেট্রিক ফাইবার স্প্লাইসিং কোর ব্যাকবোন নেটওয়ার্কস।')}
          </p>
          <div className="footer-legal-links">
            <a href="#">{t('Acceptable Use Policy', 'গ্রহণযোগ্য ব্যবহার নীতি')}</a>
            <a href="#">{t('Privacy Agreement', 'গোপনীয়তা চুক্তি')}</a>
            <a href="#">{t('SLA Core Standard', 'এসএলএ কোর স্ট্যান্ডার্ড')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
