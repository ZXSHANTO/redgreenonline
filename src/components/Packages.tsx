import { useState } from 'react';
import { RESIDENTIAL_PACKAGES } from '../data';
import { handleRipple } from './Header';
import { useLanguage } from '../context/LanguageContext';

interface PackagesProps {
  onSelectPackage: (pkgName: string, comments?: string) => void;
}

export default function Packages({ onSelectPackage }: PackagesProps) {
  const [billingType, setBillingType] = useState<'residential' | 'business'>('residential');
  const [transitioning, setTransitioning] = useState(false);
  const { t } = useLanguage();

  const handleToggle = () => {
    setTransitioning(true);
    setTimeout(() => {
      setBillingType(prev => (prev === 'residential' ? 'business' : 'residential'));
      setTransitioning(false);
    }, 200);
  };

  const getTranslatedTarget = (target: string) => {
    switch (target) {
      case "Affordable starter line for standard household internet browsing":
        return t("Affordable starter line for standard household internet browsing", "সাধারণ ব্রাউজিংয়ের জন্য সাশ্রয়ী স্টার্টার লাইন");
      case "Popular reliable internet bandwidth for families":
        return t("Popular reliable internet bandwidth for families", "পারিবারিক ব্যবহারের জন্য জনপ্রিয় ও নির্ভরযোগ্য লাইন");
      case "Sufficient bandwidth for multi-device streaming and gaming":
        return t("Sufficient bandwidth for multi-device streaming and gaming", "একাধিক ডিভাইসে স্ট্রিমিং ও গেমিংয়ের জন্য পারফেক্ট স্পিড");
      case "High performance home package with online gaming priority":
        return t("High performance home package with online gaming priority", "গেমিং ও হাই-পারফরম্যান্স ব্যবহারের বিশেষ প্যাকেজ");
      case "Heavy-duty bandwidth for bufferless 4K streaming & smart homes":
        return t("Heavy-duty bandwidth for bufferless 4K streaming & smart homes", "স্মার্ট হোম ও বাফারলেস ৪কে স্ট্রিমিংয়ের জন্য শক্তিশালী লাইন");
      case "Premium high speed optical lane for multiple simultaneous users":
        return t("Premium high speed optical lane for multiple simultaneous users", "একাধিক ব্যবহারকারীর জন্য প্রিমিয়াম হাই স্পিড অপটিক্যাল লাইন");
      case "The ultimate peak fiber experience for home power users":
        return t("The ultimate peak fiber experience for home power users", "সেরা গতির অনন্য ইন্টারনেট অভিজ্ঞতার ভিআইপি প্যাকেজ");
      default:
        return target;
    }
  };

  const getTranslatedFeature = (featureText: string) => {
    switch (featureText) {
      case "Private IP":
        return t("Private IP", "প্রাইভেট আইপি");
      case "High Speed BDIX":
        return t("High Speed BDIX", "উচ্চ গতির বিডিআইএক্স");
      case "Bufferless YouTube/Facebook":
        return t("Bufferless YouTube/Facebook", "বাফারলেস ইউটিউব ও ফেসবুক");
      case "24/7 Customer Support":
        return t("24/7 Customer Support", "২৪/৭ কাস্টমার সাপোর্ট");
      case "1:8 Connection Ratio":
        return t("1:8 Connection Ratio", "১:৮ শেয়ারড কানেকশন");
      case "HD & 4K Streaming":
        return t("HD & 4K Streaming", "এইচডি ও ৪কে স্ট্রিমিং");
      case "Online Gaming Low Ping":
        return t("Online Gaming Low Ping", "অনলাইন গেমিং লো পিং");
      default:
        return featureText;
    }
  };

  return (
    <section id="packages" className="packages-section">
      <div className="section-container">
        <div className="section-header-wrapper fade-up-element">
          <span className="section-subtitle-tag"><i className="fa-solid fa-cubes"></i> {t('TRANSPARENT TARIFFS', 'স্বচ্ছ ট্যারিফ প্ল্যান')}</span>
          <h2 className="section-main-title">{t('Select Your Speed Architecture', 'আপনার স্পিড আর্কিটেকচার নির্বাচন করুন')}</h2>
          <div className="title-accent-bar"></div>
          
          {/* Home vs Business Interactive Toggle Switch */}
          <div className="pricing-toggle-wrapper">
            <span className={`toggle-label ${billingType === 'residential' ? 'active' : ''}`} id="toggle-label-home">
              {t('Home Internet', 'হোম ইন্টারনেট')}
            </span>
            <button 
              className={`pricing-toggle-switch ${billingType === 'business' ? 'toggled' : ''}`} 
              id="pricing-toggle-switch" 
              aria-label="Toggle pricing between residential and corporate packages" 
              aria-pressed={billingType === 'business'}
              onClick={handleToggle}
            >
              <span className="toggle-handle"></span>
            </button>
            <span className={`toggle-label ${billingType === 'business' ? 'active' : ''}`} id="toggle-label-business">
              {t('Corporate Internet', 'করপোরেট ইন্টারনেট')}
            </span>
          </div>
        </div>

        {/* Dynamic Package Grid */}
        {billingType === 'residential' ? (
          <div 
            className="packages-grid active-grid"
            style={{
              opacity: transitioning ? 0 : 1,
              transform: transitioning ? 'translateY(15px)' : 'translateY(0)',
              transition: 'opacity 0.25s ease, transform 0.25s ease',
              display: transitioning ? 'none' : 'grid'
            }}
          >
            {RESIDENTIAL_PACKAGES.map((pkg) => {
              const showContactInfo = parseInt(pkg.priceValue) >= 1000;
              return (
                <article 
                  key={pkg.id} 
                  className={`package-card ${pkg.isPopular ? 'popular-package' : ''} fade-up-element`} 
                  id={pkg.id}
                >
                  {pkg.isPopular && pkg.ribbonText && (
                    <div className="popular-ribbon">{t(pkg.ribbonText, 'সেরা বিক্রি')}</div>
                  )}
                  <div className="package-card-header">
                    <h3 className="package-name">{pkg.name}</h3>
                    <p className="package-target">{getTranslatedTarget(pkg.target)}</p>
                    <div className="package-speed-badge">
                      <span className="speed-number">{pkg.speedNumber}</span>
                      <span className="speed-unit">{t(pkg.speedUnit, 'এমবিপিএস')}</span>
                    </div>
                  </div>
                  <div className="package-pricing-block">
                    <span className="currency-symbol">৳</span>
                    <span className="price-value">{pkg.priceValue}</span>
                    <span className="price-duration">{t('/ Month', '/ মাস')}</span>
                  </div>
                  <ul className="package-features-list">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className={feature.enabled ? '' : 'disabled-feature'}>
                        {feature.enabled ? (
                          <i className="fa-solid fa-check text-accent"></i>
                        ) : (
                          <i className="fa-solid fa-xmark text-danger"></i>
                        )}
                        {' '}{getTranslatedFeature(feature.text)}
                      </li>
                    ))}
                  </ul>

                  {/* Call Hotline for Premium Speeds (RINGS, XTREAM, MANGO, TAIGER-VIP) */}
                  {showContactInfo && (
                    <div className="package-direct-contact-box" style={{
                      backgroundColor: 'rgba(0, 102, 255, 0.04)',
                      border: '1px dashed rgba(0, 102, 255, 0.2)',
                      borderRadius: '8px',
                      padding: '0.6rem 0.8rem',
                      marginBottom: '1rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      fontSize: '0.85rem'
                    }}>
                      <i className="fa-solid fa-phone-volume text-accent" style={{ animation: 'pulse 1.5s infinite' }}></i>
                      <span style={{ fontWeight: 600, color: 'var(--dark)' }}>{t('CONTACT NOW:', 'হটলাইন:')}</span>
                      <a href="tel:01322667077" className="direct-call-anchor" style={{ fontWeight: 700, color: 'var(--primary)', textDecoration: 'underline' }}>
                        01322667077
                      </a>
                    </div>
                  )}

                  <div className="package-action-wrapper">
                    <button 
                      className={`btn-package-buy ${pkg.isPopular ? 'btn-popular' : ''}`}
                      onClick={(e) => {
                        handleRipple(e);
                        onSelectPackage(
                          `${pkg.name} - ${pkg.speedNumber} ${pkg.speedUnit}`, 
                          showContactInfo ? `I am interested in setting up the ${pkg.name} package (${pkg.speedNumber} ${pkg.speedUnit} at ৳${pkg.priceValue}/Month). Please contact me at your earliest convenience!` : ''
                        );
                      }}
                    >
                      {showContactInfo ? t('Contact Now', 'যোগাযোগ করুন') : t('Order Package', 'অর্ডার করুন')}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Corporate Dedicated Custom Showcase Card */
          <div 
            className="corporate-dedicated-container fade-up-element"
            style={{
              opacity: transitioning ? 0 : 1,
              transform: transitioning ? 'translateY(15px)' : 'translateY(0)',
              transition: 'opacity 0.25s ease, transform 0.25s ease',
              display: transitioning ? 'none' : 'block',
              maxWidth: '850px',
              margin: '0 auto'
            }}
          >
            <div className="corporate-hero-card" style={{
              background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              padding: '3rem 2.5rem',
              color: '#F8FAFC',
              boxShadow: '0 20px 40px rgba(15, 23, 42, 0.15)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Background ambient accents */}
              <div style={{
                position: 'absolute',
                top: '-50px',
                right: '-50px',
                width: '180px',
                height: '180px',
                borderRadius: '50%',
                background: 'rgba(0, 102, 255, 0.15)',
                filter: 'blur(40px)',
                pointerEvents: 'none'
              }}></div>
              <div style={{
                position: 'absolute',
                bottom: '-30px',
                left: '-30px',
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                background: 'rgba(34, 197, 94, 0.1)',
                filter: 'blur(30px)',
                pointerEvents: 'none'
              }}></div>

              <div className="corporate-card-grid">
                <div className="corporate-details-left">
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    color: '#38BDF8',
                    letterSpacing: '1.5px',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: '0.75rem'
                  }}>
                    <i className="fa-solid fa-building"></i> {t('Dedicated Corporate Internet', 'ডেডিকেটেড করপোরেট ইন্টারনেট')}
                  </span>
                  <h3 style={{
                    fontSize: '2rem',
                    fontWeight: 800,
                    lineHeight: '1.2',
                    marginBottom: '1rem',
                    color: '#FFFFFF'
                  }}>
                    {t('RED GREEN ONLINE Corporate Internet', 'রেড গ্রিন অনলাইন করপোরেট ইন্টারনেট')}
                  </h3>
                  <p style={{
                    fontSize: '0.95rem',
                    color: '#94A3B8',
                    lineHeight: '1.6',
                    marginBottom: '1.5rem'
                  }}>
                    {t('RED GREEN ONLINE Corporate internet refers to the network infrastructure, services, and policies used by businesses to ensure secure, high-speed, and reliable internet access for operations. We specialize in providing the best corporate internet experience to ensure uninterrupted internet connectivity.', 'রেড গ্রিন অনলাইন করপোরেট ইন্টারনেট মূলত এমন একটি শক্তিশালী নেটওয়ার্ক অবকাঠামো এবং উন্নত সেবা যা ব্যবসা প্রতিষ্ঠানসমূহের নিরবচ্ছিন্ন, সুরক্ষিত ও দ্রুতগতির ইন্টারনেট নিশ্চিত করতে ব্যবহৃত হয়। আমরা আপনার প্রতিষ্ঠানের সার্বক্ষণিক উৎপাদনশীলতা বজায় রাখতে সেরা সংযোগ সুবিধা দিতে বিশেষায়িত।')}
                  </p>

                  <div className="corporate-bullet-features" style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                    marginBottom: '1.5rem'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#E2E8F0' }}>
                      <i className="fa-solid fa-circle-check text-accent" style={{ color: '#38BDF8' }}></i>
                      <span>{t('Dedicated Core Splicing & Symmetric Fiber Core Ring', 'ডেডিকেটেড কোর স্প্লাইসিং এবং সিমেট্রিক ফাইবার রিং')}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#E2E8F0' }}>
                      <i className="fa-solid fa-circle-check text-accent" style={{ color: '#38BDF8' }}></i>
                      <span>{t('99.95% Network Availability SLA Guarantee', '৯৯.৯৫% নেটওয়ার্ক এভেইলিবিলিটি SLA গ্যারান্টি')}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#E2E8F0' }}>
                      <i className="fa-solid fa-circle-check text-accent" style={{ color: '#38BDF8' }}></i>
                      <span>{t('Active Dual-Path Routing Redundancy', 'সক্রিয় ডুয়াল-পাথ রাউটিং ব্যাকআপ')}</span>
                    </div>
                  </div>
                </div>

                <div className="corporate-action-right" style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '16px',
                  padding: '2rem 1.5rem',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <div className="corp-icon" style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(56, 189, 248, 0.1)',
                    color: '#38BDF8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.75rem',
                    marginBottom: '1rem'
                  }}>
                    <i className="fa-solid fa-headset"></i>
                  </div>
                  
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: '#94A3B8',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    marginBottom: '0.25rem',
                    display: 'block'
                  }}>
                    {t('Contact Now Your Required', 'আপনার প্রয়োজনে যোগাযোগ করুন')}
                  </span>
                  
                  <a href="tel:01322667077" className="corp-phone-link" style={{
                    fontSize: '1.65rem',
                    fontWeight: 800,
                    color: '#FFFFFF',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    margin: '0.5rem 0 1.25rem 0',
                    transition: 'color 0.2s ease'
                  }}>
                    <i className="fa-solid fa-phone" style={{ fontSize: '1.25rem', color: '#22C55E' }}></i>
                    01322667077
                  </a>

                  <button 
                    className="btn-package-buy btn-popular"
                    style={{
                      width: '100%',
                      background: 'linear-gradient(135deg, #0066FF, #00C2FF)',
                      color: '#FFFFFF',
                      border: 'none',
                      padding: '0.85rem',
                      fontWeight: 700,
                      boxShadow: '0 4px 15px rgba(0, 102, 255, 0.3)'
                    }}
                    onClick={(e) => {
                      handleRipple(e);
                      onSelectPackage(
                        "Dedicated Corporate Internet", 
                        "Hi RED GREEN ONLINE, I am interested in your Corporate Internet solutions. Please get in touch with me to discuss our business requirements."
                      );
                    }}
                  >
                    {t('Request Callback', 'কল ব্যাকের অনুরোধ করুন')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
