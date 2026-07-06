import { useEffect, useState } from 'react';

export default function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {/* Floating Interactive Communication Utility Cluster */}
      <div className="floating-actions-container" id="floating-actions-container">
        {/* Call Back Button */}
        <a 
          href="tel:+8801322667077" 
          className="floating-action-circle btn-whatsapp-direct" 
          aria-label="Directly contact sales via telephone"
          style={{ backgroundColor: 'var(--primary)' }}
        >
          <i className="fa-solid fa-phone"></i>
        </a>
        {/* WhatsApp Instant Message Chat Button */}
        <a 
          href="https://wa.me/8801322667077" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="floating-action-circle btn-whatsapp-direct" 
          aria-label="Chat with fiber splicing support on WhatsApp"
        >
          <i className="fa-brands fa-whatsapp"></i>
        </a>
      </div>

      {/* High-Performance Back To Top Button */}
      <button 
        className={`back-to-top ${isVisible ? 'visible' : ''}`} 
        id="back-to-top" 
        onClick={scrollToTop}
        aria-label="Scroll back to top of page"
      >
        <i className="fa-solid fa-chevron-up"></i>
      </button>
    </>
  );
}
