import React, { useEffect, useState } from 'react';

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
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'packages', label: 'Packages' },
    { id: 'why-choose-us', label: 'Why Us' },
    { id: 'coverage', label: 'Coverage' },
    { id: 'faq', label: 'FAQs' },
    { id: 'contact', label: 'Contact' }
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
            {menuItems.map(item => (
              <li key={item.id} className="nav-item">
                <a 
                  href={`#${item.id}`} 
                  className={`nav-link ${activeSection === item.id ? 'active-link' : ''}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Header Action CTA and Mobile Toggle */}
        <div className="header-actions">
          <a 
            href="#packages" 
            className="btn-nav-cta" 
            id="btn-nav-cta"
            onClick={(e) => {
              handleRipple(e);
              handleLinkClick(e, 'packages');
            }}
          >
            <i className="fa-solid fa-bolt icon-nav"></i> Get Connected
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
            {menuItems.map(item => (
              <li key={item.id}>
                <a 
                  href={`#${item.id}`} 
                  className="nav-link-mobile"
                  onClick={(e) => handleLinkClick(e, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a 
                href="#packages" 
                className="btn-mobile-cta"
                onClick={(e) => {
                  handleRipple(e);
                  handleLinkClick(e, 'packages');
                }}
              >
                <i className="fa-solid fa-bolt"></i> Get Connected
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
