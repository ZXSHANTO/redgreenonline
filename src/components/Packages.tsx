import { useState } from 'react';
import { RESIDENTIAL_PACKAGES, BUSINESS_PACKAGES } from '../data';
import { handleRipple } from './Header';

interface PackagesProps {
  onSelectPackage: (pkgName: string) => void;
}

export default function Packages({ onSelectPackage }: PackagesProps) {
  const [billingType, setBillingType] = useState<'residential' | 'business'>('residential');
  const [transitioning, setTransitioning] = useState(false);

  const handleToggle = () => {
    setTransitioning(true);
    setTimeout(() => {
      setBillingType(prev => (prev === 'residential' ? 'business' : 'residential'));
      setTransitioning(false);
    }, 250);
  };

  const currentPackages = billingType === 'residential' ? RESIDENTIAL_PACKAGES : BUSINESS_PACKAGES;

  return (
    <section id="packages" className="packages-section">
      <div className="section-container">
        <div className="section-header-wrapper fade-up-element">
          <span className="section-subtitle-tag"><i className="fa-solid fa-cubes"></i> TRANSPARENT TARIFFS</span>
          <h2 className="section-main-title">Select Your Speed Architecture</h2>
          <div className="title-accent-bar"></div>
          
          {/* Home vs Business Interactive Toggle Switch */}
          <div className="pricing-toggle-wrapper">
            <span className={`toggle-label ${billingType === 'residential' ? 'active' : ''}`} id="toggle-label-home">
              Residential Fiber
            </span>
            <button 
              className={`pricing-toggle-switch ${billingType === 'business' ? 'toggled' : ''}`} 
              id="pricing-toggle-switch" 
              aria-label="Toggle pricing between residential and business packages" 
              aria-pressed={billingType === 'business'}
              onClick={handleToggle}
            >
              <span className="toggle-handle"></span>
            </button>
            <span className={`toggle-label ${billingType === 'business' ? 'active' : ''}`} id="toggle-label-business">
              Business Dedicated
            </span>
          </div>
        </div>

        {/* Dynamic Package Grid */}
        <div 
          className={`packages-grid ${billingType === 'residential' ? 'active-grid' : 'hidden-grid'}`}
          style={{
            opacity: transitioning ? 0 : 1,
            transform: transitioning ? 'translateY(15px)' : 'translateY(0)',
            transition: 'opacity 0.25s ease, transform 0.25s ease',
            display: transitioning ? 'none' : 'grid'
          }}
        >
          {currentPackages.map((pkg) => (
            <article 
              key={pkg.id} 
              className={`package-card ${pkg.isPopular ? 'popular-package' : ''} fade-up-element`} 
              id={pkg.id}
            >
              {pkg.isPopular && pkg.ribbonText && (
                <div className="popular-ribbon">{pkg.ribbonText}</div>
              )}
              <div className="package-card-header">
                <h3 className="package-name">{pkg.name}</h3>
                <p className="package-target">{pkg.target}</p>
                <div className="package-speed-badge">
                  <span className="speed-number">{pkg.speedNumber}</span>
                  <span className="speed-unit">{pkg.speedUnit}</span>
                </div>
              </div>
              <div className="package-pricing-block">
                {pkg.priceValue !== 'Contact Us' && <span className="currency-symbol">$</span>}
                <span className={pkg.priceValue === 'Contact Us' ? 'price-custom-quote' : 'price-value'}>
                  {pkg.priceValue}
                </span>
                <span className="price-duration">{pkg.priceDuration}</span>
              </div>
              <ul className="package-features-list">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className={feature.enabled ? '' : 'disabled-feature'}>
                    {feature.enabled ? (
                      <i className={`fa-solid fa-check ${billingType === 'residential' ? 'text-accent' : 'text-secondary'}`}></i>
                    ) : (
                      <i className="fa-solid fa-xmark text-danger"></i>
                    )}
                    {' '}{feature.text}
                  </li>
                ))}
              </ul>
              <div className="package-action-wrapper">
                <button 
                  className={`btn-package-buy ${pkg.isPopular ? 'btn-popular' : ''}`}
                  onClick={(e) => {
                    handleRipple(e);
                    onSelectPackage(`${pkg.name} - ${pkg.speedNumber} ${pkg.speedUnit}`);
                  }}
                >
                  {billingType === 'residential' ? 'Order Package' : pkg.priceValue === 'Contact Us' ? 'Contact Enterprise Experts' : 'Request Business Line'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
