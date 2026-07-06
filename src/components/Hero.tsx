import React, { useEffect, useState, useRef } from 'react';
import { handleRipple } from './Header';

interface HeroProps {
  onSelectPackage: (pkgName: string, comments?: string) => void;
}

export default function Hero({ onSelectPackage }: HeroProps) {
  const [zipInput, setZipInput] = useState('');
  const [checkerStatus, setCheckerStatus] = useState<'idle' | 'loading' | 'active' | 'expansion' | 'outside'>('idle');
  const [checkerMsg, setCheckerMsg] = useState<React.ReactNode | string>('');
  
  // Speedometer states
  const [speed, setSpeed] = useState(0);
  const needleRef = useRef<HTMLDivElement>(null);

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
    setCheckerMsg('Querying Red Green Core Database...');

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
            <i className="fa-solid fa-circle-check"></i> Great news! Pure FTTH optical nodes are active at <strong>{val}</strong>. Up to 1 Gbps available!{' '}
            <button 
              className="btn-check-cta-action" 
              onClick={(ev) => {
                ev.preventDefault();
                onSelectPackage('Gigabit Extreme - 1 Gbps');
              }}
            >
              Install Now <i className="fa-solid fa-bolt"></i>
            </button>
          </>
        );
      } else if (isExpansion) {
        setCheckerStatus('expansion');
        setCheckerMsg(
          <>
            <i className="fa-solid fa-triangle-exclamation"></i> Direct expansion active in <strong>{val}</strong>! Core ring completion scheduled Q3/Q4 2026.{' '}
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
              Reserve Installation
            </button>
          </>
        );
      } else {
        setCheckerStatus('outside');
        setCheckerMsg(
          <>
            <i className="fa-solid fa-circle-xmark"></i> <strong>{val}</strong> is currently outside our direct fiber network ring. We offer custom commercial lines.{' '}
            <button 
              className="btn-check-cta-action-secondary" 
              onClick={(ev) => {
                ev.preventDefault();
                onSelectPackage('Enterprise Custom');
              }}
            >
              Inquire Dedicated Core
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
            <span className="badge-dot"></span> Next-Gen Fiber Technology Active
          </div>
          <h1 className="hero-title">
            Blazing Fast Internet for <span className="text-gradient">Home & Business</span>
          </h1>
          <p className="hero-subtitle">
            Experience ultra-low latency, symmetric upload/download speeds, and a 99.9% uptime guarantee with Red Green Online's premium network backbone.
          </p>

          {/* Interactive Coverage Checker Form */}
          <div className="hero-checker-box">
            <h3 className="checker-title">Check coverage in your neighborhood:</h3>
            <form id="hero-coverage-form" className="hero-coverage-form" onSubmit={handleCoverageSubmit}>
              <div className="input-wrapper">
                <i className="fa-solid fa-map-marker-alt input-icon"></i>
                <input 
                  type="text" 
                  id="hero-zip-input" 
                  placeholder="Enter Zip Code or Neighborhood..." 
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
                <i className="fa-solid fa-search"></i> Check Speed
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
              Explore Fiber Packages <i className="fa-solid fa-arrow-right"></i>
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
              Request Call Back
            </a>
          </div>

          {/* Core Network Quick Metrics */}
          <div className="hero-quick-metrics">
            <div className="quick-metric-item">
              <span className="metric-icon-wrapper"><i className="fa-solid fa-gauge-high"></i></span>
              <span className="metric-text">Up to 1 Gbps symmetric speed</span>
            </div>
            <div className="quick-metric-item">
              <span className="metric-icon-wrapper"><i className="fa-solid fa-network-wired"></i></span>
              <span className="metric-text">No data caps or throttles</span>
            </div>
          </div>
        </div>

        {/* Hero Graphic Right Panel */}
        <div className="hero-graphic-content">
          <div className="glass-display-card zoom-effect">
            <div className="glass-header">
              <span className="glass-dot-item dot-red"></span>
              <span className="glass-dot-item dot-yellow"></span>
              <span className="glass-dot-item dot-green"></span>
              <span className="glass-system-title">Speedometer Live Feed</span>
            </div>
            <div className="speedometer-wrapper">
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
                  <span className="ping-label">PING</span>
                  <span className="ping-number text-accent">2 ms</span>
                </div>
                <div className="ping-stat">
                  <span className="ping-label">JITTER</span>
                  <span className="ping-number text-secondary">0.4 ms</span>
                </div>
                <div className="ping-stat">
                  <span className="ping-label">STABILITY</span>
                  <span className="ping-number">99.99%</span>
                </div>
              </div>
            </div>
          </div>
          {/* Tiny Overlay Cards for Glassmorphism Depth */}
          <div className="overlay-card-float card-customer-satisfaction float-up-anim">
            <i className="fa-solid fa-face-smile text-accent icon-satisfaction"></i>
            <div>
              <p className="float-card-title">15,000+</p>
              <p className="float-card-desc">Active Households</p>
            </div>
          </div>
          <div className="overlay-card-float card-installation float-down-anim">
            <i className="fa-solid fa-calendar-check text-secondary icon-installation"></i>
            <div>
              <p className="float-card-title">Same Day</p>
              <p className="float-card-desc">Installation Available</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
