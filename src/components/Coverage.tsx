import React, { useState, useEffect } from 'react';
import { REGIONS_DATA } from '../data';
import { useLanguage } from '../context/LanguageContext';

export default function Coverage() {
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = useLanguage();

  // Active radar nodes state to simulate pulse sweep animations
  const [pulseActive, setPulseActive] = useState([false, false, false, false]);

  useEffect(() => {
    const intervals = [3000, 4200, 5400, 6600];
    const timers = intervals.map((ms, idx) => {
      return setInterval(() => {
        setPulseActive(prev => {
          const next = [...prev];
          next[idx] = true;
          return next;
        });

        // turn off pulse highlight after 800ms
        setTimeout(() => {
          setPulseActive(prev => {
            const next = [...prev];
            next[idx] = false;
            return next;
          });
        }, 800);
      }, ms);
    });

    return () => {
      timers.forEach(t => clearInterval(t));
    };
  }, []);

  const cleanQuery = searchQuery.trim().toLowerCase();

  const getTranslatedRegionTitle = (title: string) => {
    switch (title) {
      case "Dhaka North Grid":
        return t("Dhaka North Grid", "ঢাকা উত্তর গ্রিড");
      case "Dhaka South Grid":
        return t("Dhaka South Grid", "ঢাকা দক্ষিণ গ্রিড");
      case "Dhaka East Grid":
        return t("Dhaka East Grid", "ঢাকা পূর্ব গ্রিড");
      default:
        return title;
    }
  };

  const getTranslatedHubName = (name: string) => {
    switch (name) {
      case "Dhanmondi Center Hub":
        return t("Dhanmondi Center Hub", "ধানমন্ডি সেন্টার হাব");
      case "Mirpur Core Node":
        return t("Mirpur Core Node", "মিরপুর কোর নোড");
      case "Uttara Central Station":
        return t("Uttara Central Station", "উত্তরা সেন্ট্রাল স্টেশন");
      case "Banani Gateway Node":
        return t("Banani Gateway Node", "বনানী গেটওয়ে নোড");
      case "Gulshan Heights Hub":
        return t("Gulshan Heights Hub", "গুলশান হাইটস হাব");
      case "Baridhara Switch Station":
        return t("Baridhara Switch Station", "বারিধারা সুইচ স্টেশন");
      case "Lalbagh Core Node":
        return t("Lalbagh Core Node", "লালবাগ কোর নোড");
      case "Motijheel Core Node":
        return t("Motijheel Core Node", "মতিঝিল কোর নোড");
      case "Badda Node":
        return t("Badda Node", "বাড্ডা নোড");
      case "Khilgaon Node":
        return t("Khilgaon Node", "খিলগাঁও নোড");
      case "Wari Grid":
        return t("Wari Grid", "ওয়ারী গ্রিড");
      default:
        return name;
    }
  };

  const getTranslatedStatus = (status: string) => {
    switch (status) {
      case "Active":
        return t("Active", "সক্রিয়");
      case "Expanding Q3":
        return t("Expanding Q3", "সম্প্রসারণ Q3");
      case "Expanding Q4":
        return t("Expanding Q4", "সম্প্রসারণ Q4");
      default:
        return status;
    }
  };

  // Declaratively filter regions and their hubs
  const filteredRegions = REGIONS_DATA.map(region => {
    const matchingHubs = region.hubs.filter(hub => 
      hub.searchTerm.toLowerCase().includes(cleanQuery)
    );
    return {
      ...region,
      hubs: matchingHubs
    };
  }).filter(region => region.hubs.length > 0);

  return (
    <section id="coverage" className="coverage-section">
      <div className="section-container">
        <div className="section-header-wrapper fade-up-element">
          <span className="section-subtitle-tag"><i className="fa-solid fa-globe"></i> {t('ACTIVE BOUNDARIES', 'সক্রিয় কাভারেজ')}</span>
          <h2 className="section-main-title">{t('Coverage Areas & Connectivity Hubs', 'কাভারেজ এলাকা এবং কানেক্টিভিটি হাবসমূহ')}</h2>
          <div className="title-accent-bar"></div>
        </div>

        <div className="coverage-layout">
          {/* Search & Region List Left Card */}
          <div className="coverage-list-card fade-right-element">
            <h3 className="card-subtitle-main">{t('Search Our Active Districts', 'আপনার এলাকা খুঁজুন')}</h3>
            <p className="coverage-intro-txt">{t('We are rapidly expanding our fiber core ring. Enter your region below or view active distribution grids.', 'আমরা দ্রুত আমাদের ফাইবার কোর রিং সম্প্রসারণ করছি। নিচের ফিল্ডে আপনার এলাকার নাম লিখে খোঁজ করুন অথবা সক্রিয় গ্রিডগুলো দেখুন।')}</p>
            
            <div className="search-coverage-wrapper">
              <div className="input-wrapper">
                <i className="fa-solid fa-magnifying-glass search-icon"></i>
                <input 
                  type="text" 
                  id="coverage-area-search" 
                  placeholder={t('Type neighborhood or postal code...', 'এলাকার নাম বা পোস্টাল কোড লিখুন...')} 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search coverage areas list"
                />
              </div>
            </div>

            {/* Scrollable Regions Hub List */}
            <div className="regions-hub-list" id="regions-hub-list">
              {filteredRegions.length > 0 ? (
                filteredRegions.map((region) => (
                  <div key={region.id} className="region-hub-category">
                    <h4 className="district-header">
                      <i className={`fa-solid fa-location-crosshairs ${region.iconClass}`}></i>{' '}
                      {getTranslatedRegionTitle(region.title)}
                    </h4>
                    <ul className="hub-list">
                      {region.hubs.map((hub, idx) => (
                        <li 
                          key={idx} 
                          className={`hub-item ${hub.status === 'Active' ? 'active-hub' : 'status-expansion'}`}
                        >
                          {getTranslatedHubName(hub.name)} <span className="postal-tag">{hub.postal}</span>{' '}
                          <span className={`hub-status ${hub.status === 'Active' ? 'status-active' : 'status-pending'}`}>
                            {getTranslatedStatus(hub.status)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))
              ) : (
                <div style={{ padding: '2rem 1rem', textAlign: 'center', color: '#94a3b8' }}>
                  <i className="fa-solid fa-triangle-exclamation" style={{ fontSize: '1.5rem', marginBottom: '0.5rem', display: 'block' }}></i>
                  {t('No hubs or districts found matching ', 'কোনো হাব বা এলাকা পাওয়া যায়নি: ')} "{searchQuery}"
                </div>
              )}
            </div>
          </div>

          {/* Real-Time Connectivity Expansion Radar Graphic */}
          <div className="coverage-radar-card fade-left-element">
            <div className="radar-card-header">
              <span className="active-pulse-dot"></span> {t('Live Connectivity Status Feed', 'লাইভ কানেক্টিভিটি স্ট্যাটাস ফিড')}
            </div>
            
            <div className="radar-viewport">
              <div className="radar-sweep-line"></div>
              <div className="radar-ripple-circle circ-1"></div>
              <div className="radar-ripple-circle circ-2"></div>
              <div className="radar-ripple-circle circ-3"></div>
              
              {/* Simulated Signal Points with reactive scaling state */}
              <div 
                className="radar-signal-node node-1 active-signal-node" 
                id="node-nyc"
                style={{
                  transform: pulseActive[0] ? 'scale(1.4)' : '',
                  boxShadow: pulseActive[0] ? '0 0 20px var(--accent)' : '',
                  transition: 'transform 0.4s ease, box-shadow 0.4s ease'
                }}
              >
                <span className="radar-tag">{t('HQ Node', 'মূল হেডকোয়ার্টার নোড')}</span>
              </div>
              
              <div 
                className="radar-signal-node node-2 active-signal-node" 
                id="node-bk"
                style={{
                  transform: pulseActive[1] ? 'scale(1.4)' : '',
                  boxShadow: pulseActive[1] ? '0 0 20px var(--accent)' : '',
                  transition: 'transform 0.4s ease, box-shadow 0.4s ease'
                }}
              >
                <span className="radar-tag">{t('Core Node A', 'কোর নোড ক')}</span>
              </div>
              
              <div 
                className="radar-signal-node node-3 active-signal-node" 
                id="node-qns"
                style={{
                  transform: pulseActive[2] ? 'scale(1.4)' : '',
                  boxShadow: pulseActive[2] ? '0 0 20px var(--accent)' : '',
                  transition: 'transform 0.4s ease, box-shadow 0.4s ease'
                }}
              >
                <span className="radar-tag">{t('Core Node B', 'কোর নোড খ')}</span>
              </div>
              
              <div 
                className="radar-signal-node node-4 pending-signal-node" 
                id="node-bronx"
                style={{
                  transform: pulseActive[3] ? 'scale(1.4)' : '',
                  boxShadow: pulseActive[3] ? '0 0 20px var(--secondary)' : '',
                  transition: 'transform 0.4s ease, box-shadow 0.4s ease'
                }}
              >
                <span className="radar-tag">{t('Expanding C', 'সম্প্রসারণাধীন গ')}</span>
              </div>
            </div>

            <div className="radar-legend">
              <div className="legend-item"><span className="legend-dot status-active"></span> {t('Core Distribution Node (Active)', 'মূল ডিস্ট্রিবিউশন নোড (সক্রিয়)')}</div>
              <div className="legend-item"><span className="legend-dot status-pending"></span> {t('Scheduled Fiber Deployment', 'পরিকল্পিত ফাইবার সম্প্রসারণ')}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
