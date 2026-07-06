import React, { useState } from 'react';
import { handleRipple } from './Header';

export default function Footer() {
  const [newsEmail, setNewsEmail] = useState('');
  const [newsStatus, setNewsStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [statusMsg, setStatusMsg] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const email = newsEmail.trim();
    if (!email) return;

    setNewsStatus('loading');
    setStatusMsg('Encrypting subscription line...');

    setTimeout(() => {
      setNewsStatus('success');
      setStatusMsg(`Node active! Subscribed with ${email}.`);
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
    <footer className="footer-section">
      <div className="section-container">
        <div className="footer-widgets-layout">
          {/* Brand Widget Column */}
          <div className="footer-brand-column fade-up-element">
            <a 
              href="#hero" 
              className="logo-brand" 
              id="footer-logo-brand" 
              aria-label="Red Green Online Home"
              onClick={(e) => handleAnchorClick(e, 'hero')}
            >
              <span className="brand-red">RED</span>
              <span className="brand-green">GREEN</span>
              <span className="brand-suffix">ONLINE</span>
            </a>
            <p className="footer-desc">
              Red Green Online is a premier fiber ISP offering symmetric, gigabit, pure glass networks directly to residential homes and business terminals. No hidden fees, flat rate billing, real local tech engineers.
            </p>
            <div className="footer-socials-row">
              <a href="#" className="social-circle-btn" aria-label="Red Green Online on Facebook" onClick={handleRipple}><i className="fa-brands fa-facebook-f"></i></a>
              <a href="#" className="social-circle-btn" aria-label="Red Green Online on Twitter" onClick={handleRipple}><i className="fa-brands fa-x-twitter"></i></a>
              <a href="#" className="social-circle-btn" aria-label="Red Green Online on LinkedIn" onClick={handleRipple}><i className="fa-brands fa-linkedin-in"></i></a>
              <a href="#" className="social-circle-btn" aria-label="Red Green Online on Instagram" onClick={handleRipple}><i className="fa-brands fa-instagram"></i></a>
            </div>
          </div>

          {/* Navigation Link Lists Grid */}
          <div className="footer-links-grid-column">
            <div className="footer-links-col fade-up-element">
              <h4 className="widget-column-title">Infrastructure</h4>
              <ul className="widget-links-list">
                <li><a href="#about" onClick={(e) => handleAnchorClick(e, 'about')}>Symmetric Fiber Core</a></li>
                <li><a href="#why-choose-us" onClick={(e) => handleAnchorClick(e, 'why-choose-us')}>Optical Networks</a></li>
                <li><a href="#coverage" onClick={(e) => handleAnchorClick(e, 'coverage')}>Active Grid Mapping</a></li>
                <li><a href="#statistics" onClick={(e) => handleAnchorClick(e, 'statistics')}>Connectivity Nodes</a></li>
              </ul>
            </div>

            <div className="footer-links-col fade-up-element">
              <h4 className="widget-column-title">Company</h4>
              <ul className="widget-links-list">
                <li><a href="#about" onClick={(e) => handleAnchorClick(e, 'about')}>About Our Story</a></li>
                <li><a href="#faq" onClick={(e) => handleAnchorClick(e, 'faq')}>Service Level SLA</a></li>
                <li><a href="#contact" onClick={(e) => handleAnchorClick(e, 'contact')}>Contact Splicers</a></li>
                <li><a href="#map-section" onClick={(e) => handleAnchorClick(e, 'map-section')}>Physical Office Location</a></li>
              </ul>
            </div>
          </div>

          {/* Interactive Newsletter Subscription Widget Column */}
          <div className="footer-newsletter-column fade-up-element">
            <h4 className="widget-column-title">Newsletter Broadcast</h4>
            <p className="newsletter-expl-txt">Subscribe your terminal interface to get notifications on regional fiber line splicing expansions.</p>
            
            <form id="footer-newsletter-form" className="footer-newsletter-form" onSubmit={handleNewsletterSubmit}>
              <div className="input-wrapper">
                <i className="fa-solid fa-terminal input-icon"></i>
                <input 
                  type="email" 
                  id="newsletter-email" 
                  placeholder="name@domain.com" 
                  required 
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  aria-label="Newsletter email input"
                />
              </div>
              <button 
                type="submit" 
                className="btn-newsletter-submit" 
                id="btn-newsletter-submit"
                onClick={handleRipple}
              >
                <i className="fa-solid fa-paper-plane"></i>
              </button>
            </form>
            
            {newsStatus !== 'idle' && (
              <span 
                id="newsletter-status" 
                className={`newsletter-status-lbl ${
                  newsStatus === 'loading' ? 'status-loading' : 'text-accent'
                }`}
                aria-live="polite"
              >
                {newsStatus === 'loading' ? (
                  statusMsg
                ) : (
                  <>
                    <i className="fa-solid fa-circle-check"></i> {statusMsg}
                  </>
                )}
              </span>
            )}
          </div>
        </div>

        {/* Legal Copyright and Credits Bottom Row */}
        <div className="footer-bottom-row">
          <p className="copyright-txt">
            &copy; {new Date().getFullYear()} Red Green Online Inc. All rights reserved. Symmetrical Fiber Splicing Core Backbone Networks.
          </p>
          <div className="footer-legal-links">
            <a href="#">Acceptable Use Policy</a>
            <span className="separator-bullet">&bull;</span>
            <a href="#">Privacy Agreement</a>
            <span className="separator-bullet">&bull;</span>
            <a href="#">SLA Core Standard</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
