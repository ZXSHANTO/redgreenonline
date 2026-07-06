import { useEffect, useState } from 'react';

export default function About() {
  const [progressWidth, setProgressWidth] = useState('0%');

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
          <span className="section-subtitle-tag"><i className="fa-solid fa-circle-info"></i> WHO WE ARE</span>
          <h2 className="section-main-title">Redefining Internet Standards Since 2012</h2>
          <div className="title-accent-bar"></div>
        </div>

        <div className="about-content-grid">
          {/* About Description & Missions */}
          <div className="about-info-column fade-right-element">
            <p className="about-lead-text">
              Red Green Online is the region’s premier fiber-to-the-home (FTTH) internet provider. We own and maintain our private next-generation network infrastructure, removing middle-men to deliver direct, gigabit speed to residential neighborhoods and business hubs.
            </p>
            <p className="about-body-text">
              We started with a single mission: to provide the most reliable, unthrottled internet service backed by local, real human tech support. Today, we supply seamless digital access to thousands of users, powering smart homes, massive corporate networks, and competitive online gaming platforms alike.
            </p>

            <div className="about-bullets-list">
              <div className="bullet-item">
                <div className="bullet-icon"><i className="fa-solid fa-shield-halved"></i></div>
                <div className="bullet-text">
                  <h4>End-to-End Encryption & Security</h4>
                  <p>Enterprise-grade threat protection at the gateway level keeps your private sessions safe.</p>
                </div>
              </div>
              <div className="bullet-item">
                <div className="bullet-icon"><i className="fa-solid fa-infinity"></i></div>
                <div className="bullet-text">
                  <h4>Truly Unlimited Bandwidth</h4>
                  <p>Absolutely no data caps, no nighttime limitations, and no hidden fair usage policies.</p>
                </div>
              </div>
              <div className="bullet-item">
                <div className="bullet-icon"><i className="fa-solid fa-headset"></i></div>
                <div className="bullet-text">
                  <h4>24/7/365 On-Demand Assistance</h4>
                  <p>Direct access to our certified local network engineer helpdesk, anytime you need us.</p>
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
                  <span className="badge-dot-green animate-flicker"></span> Direct Network Node
                </div>
                <h3>The Pure Glass-Fiber Advantage</h3>
                <p>Standard copper wiring degrades data using electric pulses. Our pure glass-core cables transmit data via pulses of pure light, ensuring near zero packet loss across infinite distances.</p>
                
                <div className="tech-specification-grid">
                  <div className="spec-tile">
                    <span className="spec-label">Latency SLA</span>
                    <span className="spec-detail text-accent">&lt; 5 ms</span>
                  </div>
                  <div className="spec-tile">
                    <span className="spec-label">Line Capacity</span>
                    <span className="spec-detail">100 Gbps</span>
                  </div>
                  <div className="spec-tile">
                    <span className="spec-label">Redundancy</span>
                    <span className="spec-detail text-secondary">Quad-Path</span>
                  </div>
                </div>

                <div className="custom-progress-container">
                  <div className="progress-info">
                    <span>Network Resilience Standard</span>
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
