import { useEffect, useState, useRef } from 'react';

interface CounterProps {
  target: number;
  duration?: number;
}

function Counter({ target, duration = 2000 }: CounterProps) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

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
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <span ref={elementRef} className="stat-counter">
      {formatNumber(count)}
    </span>
  );
}

export default function Stats() {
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
            <p className="stat-label-title">Connected Residences</p>
            <p className="stat-subdesc">Households with active high-speed fiber services.</p>
          </div>

          {/* Stat 2: Active SLA Servers */}
          <div className="stat-item-box fade-up-element">
            <div className="stat-icon-wrapper"><i className="fa-solid fa-server"></i></div>
            <div className="stat-numerical-value">
              <Counter target={250} />
              <span className="stat-plus">+</span>
            </div>
            <p className="stat-label-title">Corporate Nodes</p>
            <p className="stat-subdesc">Businesses hosted on dedicated symmetrical core fibers.</p>
          </div>

          {/* Stat 3: Fiber Kilometers */}
          <div className="stat-item-box fade-up-element">
            <div className="stat-icon-wrapper"><i className="fa-solid fa-cable-car"></i></div>
            <div className="stat-numerical-value">
              <Counter target={4800} />
              <span className="stat-plus"> km</span>
            </div>
            <p className="stat-label-title">Glass Fiber Core Laid</p>
            <p className="stat-subdesc">Direct proprietary optical cable network ring lengths.</p>
          </div>

          {/* Stat 4: Support resolution */}
          <div className="stat-item-box fade-up-element">
            <div className="stat-icon-wrapper"><i className="fa-solid fa-user-shield"></i></div>
            <div className="stat-numerical-value">
              <Counter target={99} />
              <span className="stat-plus">%</span>
            </div>
            <p className="stat-label-title">On-First-Call Resolution</p>
            <p className="stat-subdesc">Inbound issues completely handled without escalations.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
