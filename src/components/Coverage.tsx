import React, { useState, useEffect } from 'react';
import { REGIONS_DATA } from '../data';

export default function Coverage() {
  const [searchQuery, setSearchQuery] = useState('');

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
          <span className="section-subtitle-tag"><i className="fa-solid fa-globe"></i> ACTIVE BOUNDARIES</span>
          <h2 className="section-main-title">Coverage Areas & Connectivity Hubs</h2>
          <div className="title-accent-bar"></div>
        </div>

        <div className="coverage-layout">
          {/* Search & Region List Left Card */}
          <div className="coverage-list-card fade-right-element">
            <h3 className="card-subtitle-main">Search Our Active Districts</h3>
            <p className="coverage-intro-txt">We are rapidly expanding our fiber core ring. Enter your region below or view active distribution grids.</p>
            
            <div className="search-coverage-wrapper">
              <div className="input-wrapper">
                <i className="fa-solid fa-magnifying-glass search-icon"></i>
                <input 
                  type="text" 
                  id="coverage-area-search" 
                  placeholder="Type neighborhood or postal code..." 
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
                      {region.title}
                    </h4>
                    <ul className="hub-list">
                      {region.hubs.map((hub, idx) => (
                        <li 
                          key={idx} 
                          className={`hub-item ${hub.status === 'Active' ? 'active-hub' : 'status-expansion'}`}
                        >
                          {hub.name} <span className="postal-tag">{hub.postal}</span>{' '}
                          <span className={`hub-status ${hub.status === 'Active' ? 'status-active' : 'status-pending'}`}>
                            {hub.status}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))
              ) : (
                <div style={{ padding: '2rem 1rem', textAlign: 'center', color: '#94a3b8' }}>
                  <i className="fa-solid fa-triangle-exclamation" style={{ fontSize: '1.5rem', marginBottom: '0.5rem', display: 'block' }}></i>
                  No hubs or districts found matching "{searchQuery}"
                </div>
              )}
            </div>
          </div>

          {/* Real-Time Connectivity Expansion Radar Graphic */}
          <div className="coverage-radar-card fade-left-element">
            <div className="radar-card-header">
              <span className="active-pulse-dot"></span> Live Connectivity Status Feed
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
                <span className="radar-tag">HQ Node</span>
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
                <span className="radar-tag">Brooklyn Core</span>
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
                <span className="radar-tag">Queens Hub</span>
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
                <span className="radar-tag">Bronx Exp</span>
              </div>
            </div>

            <div className="radar-legend">
              <div className="legend-item"><span className="legend-dot status-active"></span> Core Distribution Node (Active)</div>
              <div className="legend-item"><span className="legend-dot status-pending"></span> Scheduled Fiber Deployment</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
