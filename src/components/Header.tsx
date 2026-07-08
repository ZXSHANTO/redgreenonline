import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export function handleRipple(e: React.MouseEvent<HTMLElement>) {
  const element = e.currentTarget;
  const rect = element.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const ripple = document.createElement('span');
  ripple.className = 'button-ripple-effect';
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;

  element.appendChild(ripple);

  setTimeout(() => {
    ripple.remove();
  }, 600);
}

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isMobileMediaOpen, setIsMobileMediaOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          if (id) setActiveSection(id);
        }
      });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
    return () => {
      sections.forEach(section => observer.unobserve(section));
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(prev => {
      const next = !prev;
      if (next) {
        document.body.classList.add('overflow-hidden');
      } else {
        document.body.classList.remove('overflow-hidden');
      }
      return next;
    });
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.classList.remove('overflow-hidden');
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    closeMenu();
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

  const menuItems = [
    { id: 'hero', label: t('Home', 'হোম') },
    { id: 'about', label: t('About Us', 'আমাদের সম্পর্কে') },
    { id: 'packages', label: t('Packages', 'প্যাকেজসমূহ') },
    { id: 'why-choose-us', label: t('Why Us', 'কেন আমরা') },
    { id: 'coverage', label: t('Coverage', 'কাভারেজ') },
    { id: 'speed-test', label: t('Speed Test', 'স্পিড টেস্ট') },
    { id: 'tech-news', label: t('Tech News', 'টেক নিউজ') },
    { id: 'faq', label: t('FAQs', 'জিজ্ঞাসা') },
    { id: 'contact', label: t('Contact', 'যোগাযোগ') }
  ];

  return (
    <header className={`header-main ${isSticky ? 'sticky' : ''}`} id="header-main">
      <div className="header-container">
        {/* Logo Branding */}
        <a 
          href="#hero" 
          className="logo-brand" 
          id="logo-brand" 
          aria-label="Red Green Online Home"
          onClick={(e) => handleLinkClick(e, 'hero')}
        >
          <span className="brand-red">RED</span>
          <span className="brand-green">GREEN</span>
          <span className="brand-suffix">ONLINE</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="nav-desktop" id="nav-desktop" aria-label="Main Desktop Navigation">
          <ul className="nav-list">
            {menuItems.map(item => {
              const elements = [
                <li key={item.id} className="nav-item">
                  <a 
                    href={`#${item.id}`} 
                    className={`nav-link ${activeSection === item.id ? 'active-link' : ''}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ];

              if (item.id === 'packages') {
                elements.push(
                  <li key="media-server-desktop" className="nav-item dropdown-item-container">
                    <span className="nav-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                      {t('Media Server', 'মিডিয়া সার্ভার')} <i className="fa-solid fa-chevron-down" style={{ fontSize: '0.75rem' }}></i>
                    </span>
                    <div className="dropdown-menu-wrapper">
                      <a href="http://172.19.178.179" target="_blank" rel="noopener noreferrer" className="dropdown-link-item">
                        <div className="dropdown-icon">
                          <i className="fa-solid fa-folder-open"></i>
                        </div>
                        <div className="dropdown-content-text">
                          <span className="dropdown-link-title">{t('BDIX FTP Server', 'বিডিআইএক্স এফটিপি')}</span>
                          <span className="dropdown-link-desc">{t('100Gbps movie & software archive', '১০০জিবিপিএস মুভি ও সফটওয়্যার আর্কাইভ')}</span>
                        </div>
                      </a>
                      <a href="http://172.19.178.180" target="_blank" rel="noopener noreferrer" className="dropdown-link-item">
                        <div className="dropdown-icon" style={{ color: '#22C55E', backgroundColor: 'rgba(34, 197, 94, 0.08)' }}>
                          <i className="fa-solid fa-tv"></i>
                        </div>
                        <div className="dropdown-content-text">
                          <span className="dropdown-link-title">{t('Live TV Server', 'লাইভ টিভি সার্ভার')}</span>
                          <span className="dropdown-link-desc">{t('Stream 400+ HD live channels', '৪০০+ এইচডি লাইভ চ্যানেল স্ট্রিম')}</span>
                        </div>
                      </a>
                      <a href="http://172.19.178.178/" target="_blank" rel="noopener noreferrer" className="dropdown-link-item">
                        <div className="dropdown-icon" style={{ color: '#00C2FF', backgroundColor: 'rgba(0, 194, 255, 0.08)' }}>
                          <i className="fa-solid fa-server"></i>
                        </div>
                        <div className="dropdown-content-text">
                          <span className="dropdown-link-title">{t('Partner FTP', 'পার্টনার এফটিপি')}</span>
                          <span className="dropdown-link-desc">{t('Secondary content mirror link', 'সেকেন্ডারি কন্টেন্ট মিরর লিংক')}</span>
                        </div>
                      </a>
                    </div>
                  </li>
                );
              }
              return elements;
            })}
          </ul>
        </nav>

        {/* Header Action CTA and Mobile Toggle */}
        <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* Custom Language Switcher (Desktop) */}
          <button
            onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
            style={{
              background: isSticky ? 'rgba(0, 102, 255, 0.06)' : 'rgba(255, 255, 255, 0.12)',
              border: '1px solid',
              borderColor: isSticky ? 'rgba(0, 102, 255, 0.15)' : 'rgba(255, 255, 255, 0.25)',
              color: isSticky ? 'var(--primary)' : '#FFFFFF',
              borderRadius: '50px',
              padding: '0.45rem 0.9rem',
              fontSize: '0.8rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = isSticky ? 'var(--primary)' : '#FFFFFF';
              e.currentTarget.style.color = isSticky ? '#FFFFFF' : 'var(--primary)';
              e.currentTarget.style.borderColor = isSticky ? 'var(--primary)' : '#FFFFFF';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = isSticky ? 'rgba(0, 102, 255, 0.06)' : 'rgba(255, 255, 255, 0.12)';
              e.currentTarget.style.color = isSticky ? 'var(--primary)' : '#FFFFFF';
              e.currentTarget.style.borderColor = isSticky ? 'rgba(0, 102, 255, 0.15)' : 'rgba(255, 255, 255, 0.25)';
            }}
            title={language === 'en' ? 'Switch to Bengali' : 'English এ পরিবর্তন করুন'}
          >
            <span>{language === 'en' ? '🇧🇩 বাংলা' : '🇬🇧 EN'}</span>
          </button>

          <a 
            href="#packages" 
            className="btn-nav-cta" 
            id="btn-nav-cta"
            onClick={(e) => {
              handleRipple(e);
              handleLinkClick(e, 'packages');
            }}
          >
            <i className="fa-solid fa-bolt icon-nav"></i> {t('Get Connected', 'যুক্ত হোন')}
          </a>

          <button 
            className={`mobile-menu-toggle ${isMenuOpen ? 'active' : ''}`} 
            id="mobile-menu-toggle" 
            aria-label="Toggle navigation menu" 
            aria-expanded={isMenuOpen} 
            aria-controls="mobile-nav"
            onClick={toggleMenu}
          >
            <span className="bar bar-top"></span>
            <span className="bar bar-middle"></span>
            <span className="bar bar-bottom"></span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Overlay Drawer */}
      <div 
        className={`mobile-nav-drawer ${isMenuOpen ? 'active' : ''}`} 
        id="mobile-nav" 
        aria-hidden={!isMenuOpen}
      >
        <nav className="nav-mobile" aria-label="Mobile Navigation Drawer">
          <ul className="nav-list-mobile">
            {/* Mobile Language Switcher at Top */}
            <li style={{ padding: '0.75rem 0', borderBottom: '1px solid rgba(15, 23, 42, 0.08)', marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--dark)' }}>
                  <i className="fa-solid fa-language" style={{ marginRight: '6px', color: 'var(--primary)' }}></i> {t('Language', 'ভাষা নির্বাচন')}
                </span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    onClick={() => {
                      setLanguage('en');
                      closeMenu();
                    }}
                    style={{
                      padding: '0.35rem 0.85rem',
                      borderRadius: '50px',
                      border: '1px solid',
                      borderColor: language === 'en' ? 'var(--primary)' : 'rgba(15, 23, 42, 0.1)',
                      backgroundColor: language === 'en' ? 'var(--primary)' : 'transparent',
                      color: language === 'en' ? '#FFFFFF' : 'var(--dark)',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    English
                  </button>
                  <button
                    onClick={() => {
                      setLanguage('bn');
                      closeMenu();
                    }}
                    style={{
                      padding: '0.35rem 0.85rem',
                      borderRadius: '50px',
                      border: '1px solid',
                      borderColor: language === 'bn' ? 'var(--primary)' : 'rgba(15, 23, 42, 0.1)',
                      backgroundColor: language === 'bn' ? 'var(--primary)' : 'transparent',
                      color: language === 'bn' ? '#FFFFFF' : 'var(--dark)',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    বাংলা
                  </button>
                </div>
              </div>
            </li>

            {menuItems.map(item => {
              const elements = [
                <li key={item.id}>
                  <a 
                    href={`#${item.id}`} 
                    className="nav-link-mobile"
                    onClick={(e) => handleLinkClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ];

              if (item.id === 'packages') {
                elements.push(
                  <li key="media-server-mobile">
                    <button 
                      className={`mobile-dropdown-btn ${isMobileMediaOpen ? 'active' : ''}`}
                      onClick={() => setIsMobileMediaOpen(prev => !prev)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        width: '100%',
                        fontSize: '1.25rem',
                        fontWeight: 600,
                        color: 'var(--dark)',
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        textAlign: 'left',
                        cursor: 'pointer'
                      }}
                    >
                      <span>{t('Media Server', 'মিডিয়া সার্ভার')}</span>
                      <i className="fa-solid fa-chevron-down" style={{ fontSize: '1rem', transition: 'transform 0.3s ease', transform: isMobileMediaOpen ? 'rotate(180deg)' : 'none', color: isMobileMediaOpen ? 'var(--primary)' : '#64748B' }}></i>
                    </button>
                    <ul className={`mobile-dropdown-list ${isMobileMediaOpen ? 'open' : ''}`} style={{
                      maxHeight: isMobileMediaOpen ? '300px' : '0',
                      overflow: 'hidden',
                      transition: 'all 0.35s ease-in-out',
                      paddingLeft: '1rem',
                      borderLeft: '2px solid rgba(0, 102, 255, 0.15)',
                      marginTop: isMobileMediaOpen ? '0.75rem' : '0',
                      marginBottom: isMobileMediaOpen ? '0.75rem' : '0',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.85rem',
                      listStyle: 'none'
                    }}>
                      <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <i className="fa-solid fa-folder-open" style={{ color: 'var(--primary)', fontSize: '1.1rem' }}></i>
                        <a href="http://172.19.178.179" target="_blank" rel="noopener noreferrer" className="mobile-dropdown-item-link" onClick={closeMenu} style={{ display: 'flex', flexDirection: 'column' }}>
                          <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--dark)' }}>{t('BDIX FTP Server', 'বিডিআইএক্স এফটিপি')}</span>
                          <span style={{ fontSize: '0.75rem', color: '#64748B' }}>{t('100Gbps Movie & Software Archive', '১০০জিবিপিএস মুভি ও সফটওয়্যার আর্কাইভ')}</span>
                        </a>
                      </li>
                      <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <i className="fa-solid fa-tv" style={{ color: '#22C55E', fontSize: '1.1rem' }}></i>
                        <a href="http://172.19.178.180" target="_blank" rel="noopener noreferrer" className="mobile-dropdown-item-link" onClick={closeMenu} style={{ display: 'flex', flexDirection: 'column' }}>
                          <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--dark)' }}>{t('Live TV Server', 'লাইভ টিভি সার্ভার')}</span>
                          <span style={{ fontSize: '0.75rem', color: '#64748B' }}>{t('Stream 400+ HD Channels', '৪০০+ এইচডি লাইভ চ্যানেল')}</span>
                        </a>
                      </li>
                      <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <i className="fa-solid fa-server" style={{ color: '#00C2FF', fontSize: '1.1rem' }}></i>
                        <a href="http://172.19.178.178/" target="_blank" rel="noopener noreferrer" className="mobile-dropdown-item-link" onClick={closeMenu} style={{ display: 'flex', flexDirection: 'column' }}>
                          <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--dark)' }}>{t('Partner FTP', 'পার্টনার এফটিপি')}</span>
                          <span style={{ fontSize: '0.75rem', color: '#64748B' }}>{t('Redundant Content Mirror', ' মিরর লিংক')}</span>
                        </a>
                      </li>
                    </ul>
                  </li>
                );
              }
              return elements;
            })}
            <li>
              <a 
                href="#packages" 
                className="btn-mobile-cta"
                onClick={(e) => {
                  handleRipple(e);
                  handleLinkClick(e, 'packages');
                }}
              >
                <i className="fa-solid fa-bolt"></i> {t('Get Connected', 'যুক্ত হোন')}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
