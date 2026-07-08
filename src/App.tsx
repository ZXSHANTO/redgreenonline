import { useEffect, useState } from 'react';
import './style.css';
import Preloader from './components/Preloader';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Packages from './components/Packages';
import WhyUs from './components/WhyUs';
import Coverage from './components/Coverage';
import Stats from './components/Stats';
import SpeedTest from './components/SpeedTest';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import TechNews from './components/TechNews';
import Contact from './components/Contact';
import Map from './components/Map';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState('');
  const [comments, setComments] = useState('');

  // Scroll Reveal Observer
  useEffect(() => {
    const revealElements = document.querySelectorAll(
      '.fade-up-element, .fade-left-element, .fade-right-element, .zoom-element'
    );

    const revealObserverOptions = {
      root: null,
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.12
    };

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
          obs.unobserve(entry.target); // Reveal only once for performance
        }
      });
    }, revealObserverOptions);

    revealElements.forEach(el => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  const handleSelectPackage = (pkgName: string, messageComments?: string) => {
    setSelectedPackage(pkgName);
    if (messageComments) {
      setComments(messageComments);
    } else {
      setComments('');
    }

    // Direct offset-compensated smooth scroll to Contact Section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const headerOffset = 80;
      const elementPosition = contactSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleClearSelection = () => {
    setSelectedPackage('');
    setComments('');
  };

  return (
    <>
      {/* 1. Page loading preloader */}
      <Preloader />

      {/* 2. Sticky navigation main header */}
      <Header />

      {/* 3. Main page sections */}
      <main>
        {/* Hero check-coverage banner */}
        <Hero onSelectPackage={handleSelectPackage} />

        {/* Corporate stories & specs */}
        <About />

        {/* Subscription pricing list */}
        <Packages onSelectPackage={handleSelectPackage} />

        {/* Custom values grid */}
        <WhyUs />

        {/* Dynamic coverage hubs & radar */}
        <Coverage />

        {/* High speed numeric metrics */}
        <Stats />

        {/* Real-time internet speed diagnostic tool */}
        <SpeedTest />

        {/* Verified corporate voice */}
        <Testimonials />

        {/* Tech Tips & ISP Updates */}
        <TechNews />

        {/* Interactive accordion FAQs */}
        <FAQ />

        {/* Splicing Connection Request Registry form */}
        <Contact 
          selectedPackage={selectedPackage} 
          comments={comments} 
          onClearSelection={handleClearSelection}
        />

        {/* Headquarters physical Manhattan map location */}
        <Map />
      </main>

      {/* 4. Navigation footer and newsletter registry */}
      <Footer />

      {/* 5. Floating action utilities (WhatsApp, phone, scroll-up) */}
      <FloatingActions />
    </>
  );
}
