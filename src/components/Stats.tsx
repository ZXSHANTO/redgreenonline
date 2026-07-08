import { useEffect, useState, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface CounterProps {
  target: number;
  duration?: number;
}

function Counter({ target, duration = 2000 }: CounterProps) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);
  const { language } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Cubic Out Easing Function for sleek deceleration feel
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(easeProgress * target);

      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(animate);
  }, [hasStarted, target, duration]);

  const formatNumber = (num: number) => {
    const formatted = num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    if (language === 'bn') {
      const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
      return formatted.replace(/[0-9]/g, (w) => banglaDigits[parseInt(w)]);
    }
    return formatted;
  };

  return (
    <span ref={elementRef} className="stat-counter">
      {formatNumber(count)}
    </span>
  );
}

export default function Stats() {
  const { t } = useLanguage();

  return (
    <section id="statistics" className="statistics-section">
      <div className="section-container">
        <div className="statistics-grid">
          {/* Stat 1: Households */}
          <div className="stat-item-box fade-up-element">
            <div className="stat-icon-wrapper"><i className="fa-solid fa-house-signal"></i></div>
            <div className="stat-numerical-value">
              <Counter target={15000} />
              <span className="stat-plus">+</span>
            </div>
            <p className="stat-label-title">{t('Connected Residences', 'সংযুক্ত বাসাবাড়ি')}</p>
            <p className="stat-subdesc">{t('Households with active high-speed fiber services.', 'সক্রিয় উচ্চ গতির ফাইবার সার্ভিস সংবলিত গ্রাহক।')}</p>
          </div>

          {/* Stat 2: Active SLA Servers */}
          <div className="stat-item-box fade-up-element">
            <div className="stat-icon-wrapper"><i className="fa-solid fa-server"></i></div>
            <div className="stat-numerical-value">
              <Counter target={250} />
              <span className="stat-plus">+</span>
            </div>
            <p className="stat-label-title">{t('Corporate Nodes', 'করপোরেট সংযোগ')}</p>
            <p className="stat-subdesc">{t('Businesses hosted on dedicated symmetrical core fibers.', 'ডেডিকেটেড সিমেট্রিক ফাইবার সংযোগে পরিচালিত ব্যবসা প্রতিষ্ঠানসমূহ।')}</p>
          </div>

          {/* Stat 3: Fiber Kilometers */}
          <div className="stat-item-box fade-up-element">
            <div className="stat-icon-wrapper"><i className="fa-solid fa-cable-car"></i></div>
            <div className="stat-numerical-value">
              <Counter target={4800} />
              <span className="stat-plus"> {t('km', 'কি.মি.')}</span>
            </div>
            <p className="stat-label-title">{t('Glass Fiber Core Laid', 'স্থাপিত গ্লাস ফাইবার কোর')}</p>
            <p className="stat-subdesc">{t('Direct proprietary optical cable network ring lengths.', 'আমাদের নিজস্ব অপটিক্যাল ক্যাবল নেটওয়ার্ক রিংয়ের মোট দৈর্ঘ্য।')}</p>
          </div>

          {/* Stat 4: Support resolution */}
          <div className="stat-item-box fade-up-element">
            <div className="stat-icon-wrapper"><i className="fa-solid fa-user-shield"></i></div>
            <div className="stat-numerical-value">
              <Counter target={99} />
              <span className="stat-plus">%</span>
            </div>
            <p className="stat-label-title">{t('On-First-Call Resolution', 'প্রথম কলেই সমাধান')}</p>
            <p className="stat-subdesc">{t('Inbound issues completely handled without escalations.', 'অভিযোগসমূহ কোনো অতিরিক্ত বিলম্ব ছাড়াই প্রথম কলেই সমাধান করা হয়।')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
