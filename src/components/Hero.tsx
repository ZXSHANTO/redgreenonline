import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { handleRipple } from './Header';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onSelectPackage: (pkgName: string, comments?: string) => void;
}

export default function Hero({ onSelectPackage }: HeroProps) {
  const [zipInput, setZipInput] = useState('');
  const [checkerStatus, setCheckerStatus] = useState<'idle' | 'loading' | 'active' | 'expansion' | 'outside'>('idle');
  const [checkerMsg, setCheckerMsg] = useState<React.ReactNode | string>('');
  const { t } = useLanguage();
  
  // Speedometer states
  const [speed, setSpeed] = useState(0);
  const needleRef = useRef<HTMLDivElement>(null);

  // Tabs state
  const [activeTab, setActiveTab] = useState<'speedometer' | 'carousel'>('speedometer');
  
  // Carousel state
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Carousel images with translation support
  const CAROUSEL_IMAGES = [
    {
      url: 'https://images.unsplash.com/photo-1601524909162-be87252be298?auto=format&fit=crop&w=600&q=80',
      title: t('Pure Glass Fiber Optic Splicing', 'পিওর গ্লাস ফাইবার অপটিক স্প্লাইসিং'),
      desc: t('Direct optical core splicing ensures zero packet loss and latency.', 'সরাসরি অপটিক্যাল কোর স্প্লাইসিং জিরো প্যাকেট লস এবং সর্বনিম্ন ল্যাটেন্সি নিশ্চিত করে।')
    },
    {
      url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80',
      title: t('Red Green Core Data Center', 'রেড গ্রিন কোর ডাটা সেন্টার'),
      desc: t('High-speed routing backbones connected to multiple international exchange links.', 'একাধিক আন্তর্জাতিক এক্সচেঞ্জের সাথে যুক্ত উচ্চ-গতির রাউটিং ব্যাকবোন।')
    },
    {
      url: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=600&q=80',
      title: t('Smart Home Connected Living', 'স্মার্ট হোম ওয়াই-ফাই কানেক্টিভিটি'),
      desc: t('Seamless gigabit coverage for all your smart streaming and gaming devices.', 'আপনার ঘরের সকল স্ট্রিমিং এবং গেমিং ডিভাইসের জন্য নির্বিঘ্ন গিগাবিট কাভারেজ।')
    },
    {
      url: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=600&q=80',
      title: t('24/7 Professional Splicing SREs', '২৪/৭ প্রফেশনাল টেকনিক্যাল টিম'),
      desc: t('Local on-site support engineers ready to assist with any fiber repair.', 'যেকোনো ফাইবার মেরামতে সহায়তার জন্য নিয়োজিত আমাদের নিজস্ব দক্ষ ইঞ্জিনিয়ার টিম।')
    }
  ];

  // Auto-play effect for Carousel
  useEffect(() => {
    if (activeTab !== 'carousel') return;
    const interval = setInterval(() => {
      setDirection(1);
      setCarouselIndex((prev) => (prev + 1) % CAROUSEL_IMAGES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [activeTab, CAROUSEL_IMAGES.length]);

  // Initial speedometer sweep
  useEffect(() => {
    let animationFrameId: number;
    const targetSpeed = 940;
    const duration = 1800; // 1.8s
    const startTime = performance.now();

    const sweep = (currentTime: number) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      // Quartic Out easing
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      const currentSpeed = Math.floor(easeProgress * targetSpeed);
      
      setSpeed(currentSpeed);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(sweep);
      } else {
        // Start live micro-oscillations
        const intervalId = setInterval(() => {
          const jitter = Math.floor(Math.random() * 5) - 2; // -2 to +2 Mbps
          const liveSpeed = 940 + jitter;
          setSpeed(liveSpeed);
        }, 1500);

        return () => clearInterval(intervalId);
      }
    };

    animationFrameId = requestAnimationFrame(sweep);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Update needle angle dynamically
  useEffect(() => {
    if (needleRef.current) {
      // Map speed (0 to 1000) to degrees (-90 to +90)
      const deg = -90 + (speed / 1000) * 180;
      needleRef.current.style.transform = `rotate(${deg}deg)`;
    }
  }, [speed]);

  const handleCoverageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = zipInput.trim();
    if (!val) return;

    setCheckerStatus('loading');
    setCheckerMsg(t('Querying Red Green Core Database...', 'রেড গ্রিন কোর ডাটাবেস অনুসন্ধান করা হচ্ছে...'));

    setTimeout(() => {
      const cleanVal = val.toLowerCase();
      const activeKeywords = [
        '1209', '1216', '1230', '1212', '1211', '1219', '1203',
        'dhanmondi', 'mirpur', 'uttara', 'gulshan', 'baridhara', 'lalbagh', 'badda', 'khilgaon', 'wari'
      ];
      const expansionKeywords = [
        '1213', '1000', 'banani', 'motijheel'
      ];

      const isActive = activeKeywords.some(keyword => cleanVal.includes(keyword));
      const isExpansion = expansionKeywords.some(keyword => cleanVal.includes(keyword));

      if (isActive) {
        setCheckerStatus('active');
        setCheckerMsg(
          <>
            <i className="fa-solid fa-circle-check"></i> {t('Great news! Pure FTTH optical nodes are active at ', 'চমৎকার খবর! পিওর এফটিটিএইচ অপটিক্যাল নোড সক্রিয় রয়েছে এখানে: ')} <strong>{val}</strong>. {t('Up to 1 Gbps available! ', '১ জিবিপিএস পর্যন্ত স্পিড পাওয়া যাবে! ')}
            <button 
              className="btn-check-cta-action" 
              onClick={(ev) => {
                ev.preventDefault();
                onSelectPackage('Gigabit Extreme - 1 Gbps');
              }}
            >
              {t('Install Now ', 'এখনই সংযোগ নিন ')} <i className="fa-solid fa-bolt"></i>
            </button>
          </>
        );
      } else if (isExpansion) {
        setCheckerStatus('expansion');
        setCheckerMsg(
          <>
            <i className="fa-solid fa-triangle-exclamation"></i> {t('Direct expansion active in ', 'এখানে সরাসরি সম্প্রসারণের কাজ চলছে: ')} <strong>{val}</strong>! {t('Core ring completion scheduled Q3/Q4 2026. ', 'কোর রিং সম্পন্ন হবে Q3/Q4 ২০২৬ এ। ')}
            <button 
              className="btn-check-cta-action-secondary" 
              onClick={(ev) => {
                ev.preventDefault();
                onSelectPackage(
                  '', 
                  `I'm interested in the upcoming expansion in ${val}. Please notify me when direct fiber splicing is available.`
                );
              }}
            >
              {t('Reserve Installation', 'সংযোগ বুক করুন')}
            </button>
          </>
        );
      } else {
        setCheckerStatus('outside');
        setCheckerMsg(
          <>
            <i className="fa-solid fa-circle-xmark"></i> <strong>{val}</strong> {t('is currently outside our direct fiber network ring. We offer custom commercial lines. ', 'বর্তমানে আমাদের সরাসরি ফাইবার নেটওয়ার্ক রিংয়ের বাইরে রয়েছে। আমরা কাস্টম বাণিজ্যিক সংযোগ অফার করি। ')}
            <button 
              className="btn-check-cta-action-secondary" 
              onClick={(ev) => {
                ev.preventDefault();
                onSelectPackage('Enterprise Custom');
              }}
            >
              {t('Inquire Dedicated Core', 'ডেডিকেটেড সংযোগের তথ্য')}
            </button>
          </>
        );
      }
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
    <section id="hero" className="hero-section">
      <div className="hero-container">
        {/* Hero Text Left Panel */}
        <div className="hero-text-content">
          <div className="badge-new-arrival">
            <span className="badge-dot"></span> {t('Next-Gen Fiber Technology Active', 'নেক্সট-জেন ফাইবার প্রযুক্তি সক্রিয়')}
          </div>
          <h1 className="hero-title">
            {t('Blazing Fast Internet for ', 'বাসা ও অফিসের জন্য ')}<span className="text-gradient">{t('Home & Business', 'অত্যন্ত দ্রুতগতির ইন্টারনেট')}</span>
          </h1>
          <p className="hero-subtitle">
            {t("Experience ultra-low latency, symmetric upload/download speeds, and a 99.9% uptime guarantee with Red Green Online's premium network backbone.", "রেড গ্রিন অনলাইনের প্রিমিয়াম নেটওয়ার্ক ব্যাকবোনের সাথে আল্ট্রা-লো ল্যাটেন্সি, সিমেট্রিক আপলোড/ডাউনলোড স্পিড এবং ৯৯.৯% আপটাইম গ্যারান্টি উপভোগ করুন।")}
          </p>

          {/* Interactive Coverage Checker Form */}
          <div className="hero-checker-box">
            <h3 className="checker-title">{t('Check coverage in your neighborhood:', 'আপনার এলাকায় কাভারেজ চেক করুন:')}</h3>
            <form id="hero-coverage-form" className="hero-coverage-form" onSubmit={handleCoverageSubmit}>
              <div className="input-wrapper">
                <i className="fa-solid fa-map-marker-alt input-icon"></i>
                <input 
                  type="text" 
                  id="hero-zip-input" 
                  placeholder={t('Enter Zip Code or Neighborhood...', 'জিপ কোড বা এলাকার নাম দিন...')} 
                  required 
                  value={zipInput}
                  onChange={(e) => setZipInput(e.target.value)}
                  aria-label="Zip code or neighborhood query"
                />
              </div>
              <button 
                type="submit" 
                className="btn-check-coverage" 
                id="btn-check-coverage"
                onClick={handleRipple}
              >
                <i className="fa-solid fa-search"></i> {t('Check Speed', 'কাভারেজ দেখুন')}
              </button>
            </form>
            
            {checkerStatus !== 'idle' && (
              <div 
                id="hero-checker-result" 
                className={`checker-result-message ${
                  checkerStatus === 'loading' ? 'status-loading' : 
                  checkerStatus === 'active' ? 'text-accent font-sans' : 
                  checkerStatus === 'expansion' ? 'text-secondary font-sans' : 
                  'text-danger font-sans'
                }`}
                aria-live="polite"
              >
                {checkerStatus === 'loading' ? (
                  <>
                    <i className="fa-solid fa-spinner fa-spin text-secondary"></i> {checkerMsg}
                  </>
                ) : (
                  checkerMsg
                )}
              </div>
            )}
          </div>

          {/* Quick Actions & CTA Buttons */}
          <div className="hero-cta-buttons">
            <a 
              href="#packages" 
              className="btn-primary-action" 
              id="btn-hero-packages"
              onClick={(e) => {
                handleRipple(e);
                handleAnchorClick(e, 'packages');
              }}
            >
              {t('Explore Fiber Packages ', 'ফাইবার প্যাকেজসমূহ দেখুন ')}<i className="fa-solid fa-arrow-right"></i>
            </a>
            <a 
              href="#contact" 
              className="btn-secondary-action" 
              id="btn-hero-consultation"
              onClick={(e) => {
                handleRipple(e);
                handleAnchorClick(e, 'contact');
              }}
            >
              {t('Request Call Back', 'কল ব্যাক অনুরোধ')}
            </a>
          </div>

          {/* Core Network Quick Metrics */}
          <div className="hero-quick-metrics">
            <div className="quick-metric-item">
              <span className="metric-icon-wrapper"><i className="fa-solid fa-gauge-high"></i></span>
              <span className="metric-text">{t('Up to 1 Gbps symmetric speed', '১ জিবিপিএস পর্যন্ত সিমেট্রিক স্পিড')}</span>
            </div>
            <div className="quick-metric-item">
              <span className="metric-icon-wrapper"><i className="fa-solid fa-network-wired"></i></span>
              <span className="metric-text">{t('No data caps or throttles', 'কোন ডাটা ক্যাপ বা স্পিড থ্রটল নেই')}</span>
            </div>
          </div>
        </div>

        {/* Hero Graphic Right Panel */}
        <div className="hero-graphic-content">
          <div className="glass-display-card zoom-effect" style={{ paddingBottom: '1.5rem' }}>
            <div className="glass-header">
              <span className="glass-dot-item dot-red"></span>
              <span className="glass-dot-item dot-yellow"></span>
              <span className="glass-dot-item dot-green"></span>
              <span className="glass-system-title">
                {activeTab === 'speedometer' ? t('Speedometer Live Feed', 'স্পিডোমিটার লাইভ ফিড') : t('Image Showcase Gallery', 'গ্যালারি শোকেস')}
              </span>
            </div>

            {/* Segmented Tab Switcher */}
            <div style={{
              display: 'flex',
              background: 'rgba(15, 23, 42, 0.04)',
              borderRadius: '50px',
              padding: '4px',
              margin: '1.25rem 1.5rem 0.5rem 1.5rem',
              border: '1px solid rgba(0, 102, 255, 0.06)'
            }}>
              <button
                type="button"
                onClick={() => setActiveTab('speedometer')}
                style={{
                  flex: 1,
                  padding: '0.6rem 1rem',
                  borderRadius: '50px',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  backgroundColor: activeTab === 'speedometer' ? 'var(--primary)' : 'transparent',
                  color: activeTab === 'speedometer' ? '#FFFFFF' : '#64748B',
                  boxShadow: activeTab === 'speedometer' ? '0 4px 12px rgba(0, 102, 255, 0.15)' : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <i className="fa-solid fa-gauge-high"></i>
                <span>{t('Live Speed', 'লাইভ স্পিড')}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('carousel')}
                style={{
                  flex: 1,
                  padding: '0.6rem 1rem',
                  borderRadius: '50px',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  backgroundColor: activeTab === 'carousel' ? 'var(--primary)' : 'transparent',
                  color: activeTab === 'carousel' ? '#FFFFFF' : '#64748B',
                  boxShadow: activeTab === 'carousel' ? '0 4px 12px rgba(0, 102, 255, 0.15)' : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <i className="fa-solid fa-images"></i>
                <span>{t('Carousel Option', 'ইমেজ ক্যারোসেল')}</span>
              </button>
            </div>

            {/* TAB CONTENT 1: Live Speedometer */}
            {activeTab === 'speedometer' && (
              <div className="speedometer-wrapper animate-fade-in" style={{ animation: 'fadeIn 0.4s ease' }}>
                <div className="speed-dial">
                  <div className="speed-progress-ring"></div>
                  <div className="speed-needle" ref={needleRef} id="speed-needle"></div>
                  <div className="speed-value-display">
                    <span className="speed-value" id="live-speed-counter">{speed}</span>
                    <span className="speed-unit">Mbps</span>
                  </div>
                </div>
                <div className="speed-ping-stats">
                  <div className="ping-stat">
                    <span className="ping-label">{t('PING', 'পিং')}</span>
                    <span className="ping-number text-accent">2 ms</span>
                  </div>
                  <div className="ping-stat">
                    <span className="ping-label">{t('JITTER', 'জিটার')}</span>
                    <span className="ping-number text-secondary">0.4 ms</span>
                  </div>
                  <div className="ping-stat">
                    <span className="ping-label">{t('STABILITY', 'স্ট্যাবিলিটি')}</span>
                    <span className="ping-number">99.99%</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 2: Image Carousel */}
            {activeTab === 'carousel' && (
              <div className="carousel-wrapper" style={{
                position: 'relative',
                margin: '1.25rem 1.5rem 0.5rem 1.5rem',
                borderRadius: '12px',
                overflow: 'hidden',
                height: '270px',
                boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)',
                border: '1px solid rgba(15, 23, 42, 0.06)',
                backgroundColor: '#0F172A',
                animation: 'fadeIn 0.4s ease'
              }}>
                {/* Active Image with Transition */}
                <AnimatePresence initial={false} custom={direction} mode="popLayout">
                  <motion.div
                    key={carouselIndex}
                    custom={direction}
                    variants={{
                      enter: (dir: number) => ({
                        x: dir > 0 ? '100%' : dir < 0 ? '-100%' : 0,
                        opacity: 0
                      }),
                      center: {
                        x: 0,
                        opacity: 1
                      },
                      exit: (dir: number) => ({
                        x: dir < 0 ? '100%' : dir > 0 ? '-100%' : 0,
                        opacity: 0
                      })
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      x: { type: 'spring', stiffness: 260, damping: 28 },
                      opacity: { duration: 0.25 }
                    }}
                    style={{
                      width: '100%',
                      height: '100%',
                      position: 'absolute',
                      top: 0,
                      left: 0
                    }}
                  >
                    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
                      <img 
                        src={CAROUSEL_IMAGES[carouselIndex].url} 
                        referrerPolicy="no-referrer"
                        alt={CAROUSEL_IMAGES[carouselIndex].title} 
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          opacity: 0.85
                        }}
                      />
                      {/* Elegant Vignette Overlay */}
                      <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(to bottom, rgba(15,23,42,0.1) 0%, rgba(15,23,42,0.4) 50%, rgba(15,23,42,0.92) 100%)',
                        pointerEvents: 'none'
                      }} />

                      {/* Carousel Content text overlay */}
                      <div style={{
                        position: 'absolute',
                        bottom: '0',
                        left: '0',
                        width: '100%',
                        padding: '1.2rem',
                        textAlign: 'left',
                        color: '#FFFFFF'
                      }}>
                        <h4 style={{
                          fontSize: '1rem',
                          fontWeight: 800,
                          marginBottom: '0.25rem',
                          color: '#FFFFFF',
                          letterSpacing: '-0.3px',
                          textShadow: '0 2px 4px rgba(0,0,0,0.5)'
                        }}>
                          {CAROUSEL_IMAGES[carouselIndex].title}
                        </h4>
                        <p style={{
                          fontSize: '0.75rem',
                          color: 'rgba(255, 255, 255, 0.85)',
                          lineHeight: '1.35',
                          margin: 0,
                          textShadow: '0 1px 2px rgba(0,0,0,0.5)'
                        }}>
                          {CAROUSEL_IMAGES[carouselIndex].desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Left Arrow Button */}
                <button
                  type="button"
                  onClick={() => {
                    setDirection(-1);
                    setCarouselIndex((prev) => (prev - 1 + CAROUSEL_IMAGES.length) % CAROUSEL_IMAGES.length);
                  }}
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '10px',
                    transform: 'translateY(-50%)',
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    backdropFilter: 'blur(5px)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    border: '1px solid rgba(255,255,255,0.2)',
                    zIndex: 30
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--primary)';
                    e.currentTarget.style.borderColor = 'var(--primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                  }}
                  title="Previous Slide"
                >
                  <i className="fa-solid fa-chevron-left" style={{ fontSize: '0.8rem' }}></i>
                </button>

                {/* Right Arrow Button */}
                <button
                  type="button"
                  onClick={() => {
                    setDirection(1);
                    setCarouselIndex((prev) => (prev + 1) % CAROUSEL_IMAGES.length);
                  }}
                  style={{
                    position: 'absolute',
                    top: '50%',
                    right: '10px',
                    transform: 'translateY(-50%)',
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    backdropFilter: 'blur(5px)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    border: '1px solid rgba(255,255,255,0.2)',
                    zIndex: 30
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--primary)';
                    e.currentTarget.style.borderColor = 'var(--primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                  }}
                  title="Next Slide"
                >
                  <i className="fa-solid fa-chevron-right" style={{ fontSize: '0.8rem' }}></i>
                </button>

                {/* Slide Indicators / Dots */}
                <div style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  display: 'flex',
                  gap: '6px',
                  zIndex: 30
                }}>
                  {CAROUSEL_IMAGES.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setDirection(idx > carouselIndex ? 1 : -1);
                        setCarouselIndex(idx);
                      }}
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        padding: 0,
                        cursor: 'pointer',
                        transition: 'all 0.3s',
                        backgroundColor: idx === carouselIndex ? 'var(--primary)' : 'rgba(255,255,255,0.4)',
                        border: 'none',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.3)'
                      }}
                    />
                  ))}
                </div>

                {/* Info Overlay Tag on Carousel Top Left */}
                <div style={{
                  position: 'absolute',
                  top: '12px',
                  left: '12px',
                  padding: '4px 10px',
                  borderRadius: '50px',
                  backgroundColor: 'rgba(15,23,42,0.6)',
                  backdropFilter: 'blur(5px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#FFFFFF',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent)', display: 'inline-block' }}></span>
                  {t('ISP Gallery', 'আইএসপি গ্যালারি')}
                </div>
              </div>
            )}

            {/* How to Upload Instruction Link Button */}
            {activeTab === 'carousel' && (
              <div style={{ textAlign: 'center', marginTop: '0.75rem', padding: '0 1.5rem' }}>
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(true)}
                  style={{
                    fontSize: '0.75rem',
                    color: 'var(--primary)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    transition: 'all 0.2s',
                    textDecoration: 'underline'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--secondary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--primary)'}
                >
                  <i className="fa-solid fa-circle-question" style={{ color: 'var(--primary)' }}></i>
                  {t('How to Upload Your Own Images?', 'এখানে নিজের ইমেজ কিভাবে আপলোড করবেন?')}
                </button>
              </div>
            )}
          </div>

          {/* Tiny Overlay Cards for Glassmorphism Depth */}
          <div className="overlay-card-float card-customer-satisfaction float-up-anim">
            <i className="fa-solid fa-face-smile text-accent icon-satisfaction"></i>
            <div>
              <p className="float-card-title">15,000+</p>
              <p className="float-card-desc">{t('Active Households', 'সক্রিয় গ্রাহকসমূহ')}</p>
            </div>
          </div>
          <div className="overlay-card-float card-installation float-down-anim">
            <i className="fa-solid fa-calendar-check text-secondary icon-installation"></i>
            <div>
              <p className="float-card-title">{t('Same Day', 'একই দিনে')}</p>
              <p className="float-card-desc">{t('Installation Available', 'সংযোগ সুবিধা')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* MODERN GLASSMORPHIC MODAL BACKDROP FOR IMAGE UPLOAD GUIDES */}
      {isUploadModalOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(15, 23, 42, 0.4)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem',
          animation: 'fadeIn 0.3s ease'
        }}
        onClick={() => setIsUploadModalOpen(false)}
        >
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '20px',
            width: '100%',
            maxWidth: '620px',
            maxHeight: '90vh',
            overflowY: 'auto',
            border: '1px solid rgba(0, 102, 255, 0.1)',
            boxShadow: '0 20px 50px rgba(15, 23, 42, 0.15)',
            position: 'relative',
            animation: 'slideUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
            color: 'var(--dark)'
          }}
          onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{
              padding: '1.5rem 1.75rem',
              borderBottom: '1px solid rgba(15, 23, 42, 0.06)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'linear-gradient(135deg, rgba(0, 102, 255, 0.03) 0%, rgba(0, 194, 255, 0.03) 100%)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <i className="fa-solid fa-cloud-arrow-up" style={{ color: 'var(--primary)', fontSize: '1.4rem' }}></i>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0, color: 'var(--dark)' }}>
                  {t('Image Upload Instructions', 'ইমেজ আপলোড করার নির্দেশনাবলী')}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(15, 23, 42, 0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  border: 'none',
                  color: '#64748B',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)'; e.currentTarget.style.color = '#EF4444'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(15, 23, 42, 0.05)'; e.currentTarget.style.color = '#64748B'; }}
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              {/* Step 1 */}
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', marginBottom: '0.5rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '22px', height: '22px', borderRadius: '50%', backgroundColor: 'rgba(0, 102, 255, 0.1)', fontSize: '0.75rem', fontWeight: 800 }}>১</span>
                  {t('Step 1: Upload Your File to AI Studio', 'ধাপ ১: এআই স্টুডিও ওয়ার্কস্পেসে ফাইল আপলোড করুন')}
                </h4>
                <p style={{ fontSize: '0.82rem', color: '#475569', lineHeight: '1.5', margin: '0 0 0.5rem 1.8rem' }}>
                  {t('Look at the left sidebar file explorer. Simply drag and drop your image files directly into the ', 'বাম পাশের ফাইল এক্সপ্লোরারে লক্ষ্য করুন। আপনার কম্পিউটার থেকে ছবিগুলো সরাসরি টেনে এনে (Drag & Drop) ')}
                  <strong style={{ color: 'var(--dark)' }}>public/</strong>
                  {t(' folder. Alternatively, click the upload icon in the file explorer to upload files manually.', ' ফোল্ডারে ছেড়ে দিন। অথবা ফোল্ডারের আপলোড বাটনে ক্লিক করে ফাইল নির্বাচন করতে পারেন।')}
                </p>
              </div>

              {/* Step 2 */}
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', marginBottom: '0.5rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '22px', height: '22px', borderRadius: '50%', backgroundColor: 'rgba(0, 102, 255, 0.1)', fontSize: '0.75rem', fontWeight: 800 }}>২</span>
                  {t('Step 2: File Path Referencing in Code', 'ধাপ ২: ছবিগুলো কোড ফাইলে লিংক করার নিয়ম')}
                </h4>
                <p style={{ fontSize: '0.82rem', color: '#475569', lineHeight: '1.5', margin: '0 0 0.5rem 1.8rem' }}>
                  {t('Any file inside the ', '')}
                  <strong style={{ color: 'var(--dark)' }}>public/</strong>
                  {t(' folder is served at the root of the application. For example, if you upload a file named ', ' ফোল্ডারের ফাইলগুলো সরাসরি রুট ডিরেক্টরিতে থাকে। উদাহরণস্বরূপ, যদি আপনি ')}
                  <code style={{ backgroundColor: 'rgba(0,102,255,0.06)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)' }}>my_slider_1.jpg</code>
                  {t(' to the public directory, the image path in code will be exactly ', ' নামে একটি ছবি আপলোড দেন, কোডে সেটির সোর্স হবে ')}
                  <code style={{ backgroundColor: 'rgba(0,102,255,0.06)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)' }}>"/my_slider_1.jpg"</code>.
                </p>
              </div>

              {/* Step 3 */}
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', marginBottom: '0.5rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '22px', height: '22px', borderRadius: '50%', backgroundColor: 'rgba(0, 102, 255, 0.1)', fontSize: '0.75rem', fontWeight: 800 }}>৩</span>
                  {t('Step 3: Where to edit in Code Files', 'ধাপ ৩: কোডের কোন ফাইলে পরিবর্তন করবেন')}
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', margin: '0 0 0 1.8rem', fontSize: '0.82rem', color: '#475569', lineHeight: '1.5' }}>
                  <div>
                    <strong style={{ color: 'var(--dark)' }}>• {t('Hero Carousel (This Area):', 'হিরো ক্যারোসেল (এই বিভাগ):')}</strong><br />
                    {t('Open ', 'ফাইলটি ওপেন করুন: ')}<code style={{ fontSize: '0.75rem' }}>/src/components/Hero.tsx</code>{t(', locate the ', ' এবং ')}<code style={{ fontSize: '0.75rem' }}>CAROUSEL_IMAGES</code>{t(' array at the top, and update the URL fields with your uploaded image paths.', ' ভেরিয়েবলে ছবির নামগুলো আপডেট করে দিন।')}
                  </div>
                  <div>
                    <strong style={{ color: 'var(--dark)' }}>• {t('Tech News Images:', 'টেক নিউজ বিভাগ:')}</strong><br />
                    {t('Open ', 'ফাইলটি ওপেন করুন: ')}<code style={{ fontSize: '0.75rem' }}>/src/components/TechNews.tsx</code>{t(' and change the Unsplash URLs in the ', ' এবং ')}<code style={{ fontSize: '0.75rem' }}>&lt;img src=... /&gt;</code>{t(' tag to your own images.', ' ট্যাগে আপনার ছবির লিংক বসিয়ে দিন।')}
                  </div>
                  <div>
                    <strong style={{ color: 'var(--dark)' }}>• {t('About, Map or Preloader Logo:', 'আমাদের পরিচিতি ও লোগো:')}</strong><br />
                    {t('You can easily swap logos or backgrounds by replacing the respective assets inside their component files.', 'একইভাবে অন্যান্য কম্পোনেন্ট ফাইলে আপনার পছন্দমতো ইমেজ বা লোগো যুক্ত করে নিতে পারবেন।')}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div style={{
              padding: '1.25rem 1.75rem',
              borderTop: '1px solid rgba(15, 23, 42, 0.06)',
              display: 'flex',
              justifyContent: 'flex-end',
              background: 'rgba(15, 23, 42, 0.01)'
            }}>
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                style={{
                  backgroundColor: 'var(--primary)',
                  color: '#FFFFFF',
                  padding: '0.6rem 1.5rem',
                  borderRadius: '50px',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(0, 102, 255, 0.2)',
                  transition: 'all 0.2s',
                  border: 'none'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--secondary)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--primary)'}
              >
                {t('Understood, Close', 'ঠিক আছে, বন্ধ করুন')}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
