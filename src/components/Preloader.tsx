import { useEffect, useState } from 'react';

export default function Preloader() {
  const [opacity, setOpacity] = useState(1);
  const [display, setDisplay] = useState('flex');

  useEffect(() => {
    // Fade out preloader after 1 second or on document loading completion
    const fadeTimeout = setTimeout(() => {
      setOpacity(0);
      const hideTimeout = setTimeout(() => {
        setDisplay('none');
      }, 600);
      return () => clearTimeout(hideTimeout);
    }, 1000);

    return () => clearTimeout(fadeTimeout);
  }, []);

  if (display === 'none') return null;

  return (
    <div
      id="preloader"
      className="preloader-container"
      role="status"
      aria-label="Loading page contents"
      style={{
        opacity: opacity,
        transition: 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
        display: display,
      }}
    >
      <div className="loader-ripple-wrapper">
        <div className="loader-ripple"></div>
        <div className="loader-ripple-delayed"></div>
      </div>
      <p className="loader-text">Red Green Online</p>
    </div>
  );
}
