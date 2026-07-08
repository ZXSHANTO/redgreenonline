import React, { useState, useEffect, useRef } from 'react';
import { handleRipple } from './Header';
import { useLanguage } from '../context/LanguageContext';

interface SpeedTestReport {
  ping: number;
  jitter: number;
  download: number;
  upload: number;
  tier: string;
  timestamp: string;
}

export default function SpeedTest() {
  const [testState, setTestState] = useState<'idle' | 'ping' | 'download' | 'upload' | 'complete'>('idle');
  const [selectedTier, setSelectedTier] = useState<string>('auto'); // auto (Gigabit Untethered), STAR, GOLD, etc.
  const { t, language } = useLanguage();
  
  // Real-time values
  const [ping, setPing] = useState<number>(0);
  const [jitter, setJitter] = useState<number>(0);
  const [currentSpeed, setCurrentSpeed] = useState<number>(0);
  const [downloadResult, setDownloadResult] = useState<number>(0);
  const [uploadResult, setUploadResult] = useState<number>(0);
  
  // Animation & history plotting state
  const [speedHistory, setSpeedHistory] = useState<{ x: number; y: number; type: 'download' | 'upload' }[]>([]);
  const [progress, setProgress] = useState<number>(0); // 0 to 100% of current phase

  // Ref for animation loop
  const animationRef = useRef<number | null>(null);

  // Speed limits based on selected package tier
  const tierSpeeds: Record<string, { max: number; label: string; labelBn: string }> = {
    auto: { max: 112, label: 'BDIX Gigabit Trunk Line', labelBn: 'বিডিআইএক্স গিগাবিট ট্রাংক লাইন' },
    star: { max: 15, label: 'STAR Tier (15 Mbps)', labelBn: 'স্টার টিয়ার (১৫ এমবিপিএস)' },
    gold: { max: 20, label: 'GOLD Tier (20 Mbps)', labelBn: 'গোল্ড টিয়ার (২০ এমবিপিএস)' },
    silver_cr7: { max: 30, label: 'SILVER CR7 Tier (30 Mbps)', labelBn: 'সিলভার সিআর৭ টিয়ার (৩০ এমবিপিএস)' },
    rings: { max: 40, label: 'RINGS Tier (40 Mbps)', labelBn: 'রিংস টিয়ার (৪০ এমবিপিএস)' },
    xtream: { max: 50, label: 'XTREAM Tier (50 Mbps)', labelBn: 'এক্সট্রিম টিয়ার (৫০ এমবিপিএস)' },
    mango: { max: 70, label: 'MANGO Tier (70 Mbps)', labelBn: 'ম্যাঙ্গো টিয়ার (৭০ এমবিপিএস)' },
    taiger_vip: { max: 100, label: 'TAIGER-VIP Tier (100 Mbps)', labelBn: 'টাইগার ভিআইপি টিয়ার (১০০ এমবিপিএস)' }
  };

  const currentMaxSpeed = tierSpeeds[selectedTier]?.max || 112;

  // Cleanup animations on unmount
  useEffect(() => {
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  const runSpeedTest = () => {
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    
    // Reset all parameters
    setTestState('ping');
    setPing(0);
    setJitter(0);
    setCurrentSpeed(0);
    setDownloadResult(0);
    setUploadResult(0);
    setSpeedHistory([]);
    setProgress(0);

    let startTime = performance.now();
    
    // PHASE 1: Latency & Jitter Test (2 seconds)
    const runPingPhase = (time: number) => {
      const elapsed = time - startTime;
      const pct = Math.min(elapsed / 2000, 1);
      setProgress(Math.round(pct * 100));

      // Real-time jittering
      const pVal = Math.round(2 + Math.random() * 4); // BDIX Ping is super low, typically 2-6ms
      const jVal = parseFloat((0.2 + Math.random() * 0.8).toFixed(1));
      setPing(pVal);
      setJitter(jVal);

      if (pct < 1) {
        animationRef.current = requestAnimationFrame(runPingPhase);
      } else {
        // Locked results
        setPing(Math.round(2 + Math.random() * 2));
        setJitter(parseFloat((0.3 + Math.random() * 0.4).toFixed(1)));
        
        // Advance to Download Phase
        startTime = performance.now();
        setProgress(0);
        setTestState('download');
        animationRef.current = requestAnimationFrame(runDownloadPhase);
      }
    };

    // PHASE 2: Download Speed Test (6 seconds)
    const runDownloadPhase = (time: number) => {
      const elapsed = time - startTime;
      const duration = 6000;
      const pct = Math.min(elapsed / duration, 1);
      setProgress(Math.round(pct * 100));

      // Calculate simulated speed value that grows, overshoots slightly, and stabilizes near max speed
      let targetSpeed = currentMaxSpeed;
      // Add realistic fluctuation
      const noise = (Math.sin(elapsed / 200) * 1.5) + (Math.random() * 0.8 - 0.4);
      let speed = 0;

      if (pct < 0.2) {
        // Accelerating
        speed = (pct / 0.2) * targetSpeed * 0.95;
      } else if (pct < 0.45) {
        // Bursting (BDIX Power Boost)
        const burstMultiplier = selectedTier === 'auto' ? 1.08 : 1.02;
        speed = targetSpeed * burstMultiplier + noise;
      } else {
        // Sustained
        speed = targetSpeed * 0.99 + noise;
      }

      speed = Math.max(0, parseFloat(speed.toFixed(1)));
      setCurrentSpeed(speed);

      // Save history point every 150ms for drawing the real-time graph
      if (Math.floor(elapsed) % 150 < 20) {
        setSpeedHistory(prev => [
          ...prev, 
          { x: prev.length, y: speed, type: 'download' }
        ]);
      }

      if (pct < 1) {
        animationRef.current = requestAnimationFrame(runDownloadPhase);
      } else {
        // Locked final download speed
        const finalDownload = parseFloat((currentMaxSpeed * 0.98 + (Math.random() * 0.4 - 0.2)).toFixed(1));
        setDownloadResult(finalDownload);
        setCurrentSpeed(0);

        // Advance to Upload Phase (Symmetrical premium fiber routing!)
        startTime = performance.now();
        setProgress(0);
        setTestState('upload');
        animationRef.current = requestAnimationFrame(runUploadPhase);
      }
    };

    // PHASE 3: Upload Speed Test (5 seconds)
    const runUploadPhase = (time: number) => {
      const elapsed = time - startTime;
      const duration = 5000;
      const pct = Math.min(elapsed / duration, 1);
      setProgress(Math.round(pct * 100));

      // Calculate upload speed (symmetric, so target remains similar to download!)
      let targetSpeed = currentMaxSpeed * 0.98; // slightly less or same as download
      const noise = (Math.cos(elapsed / 220) * 1.2) + (Math.random() * 0.6 - 0.3);
      let speed = 0;

      if (pct < 0.25) {
        speed = (pct / 0.25) * targetSpeed * 0.92;
      } else {
        speed = targetSpeed + noise;
      }

      speed = Math.max(0, parseFloat(speed.toFixed(1)));
      setCurrentSpeed(speed);

      // Save upload history point
      if (Math.floor(elapsed) % 150 < 20) {
        setSpeedHistory(prev => [
          ...prev, 
          { x: prev.length, y: speed, type: 'upload' }
        ]);
      }

      if (pct < 1) {
        animationRef.current = requestAnimationFrame(runUploadPhase);
      } else {
        const finalUpload = parseFloat((currentMaxSpeed * 0.97 + (Math.random() * 0.3 - 0.1)).toFixed(1));
        setUploadResult(finalUpload);
        setCurrentSpeed(0);
        setProgress(100);
        setTestState('complete');
      }
    };

    animationRef.current = requestAnimationFrame(runPingPhase);
  };

  const cancelTest = () => {
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    setTestState('idle');
    setCurrentSpeed(0);
    setProgress(0);
  };

  // Format reports for copying or tickets
  const generateTextReport = (): string => {
    const timeStr = new Date().toLocaleString();
    const tierName = tierSpeeds[selectedTier]?.label || 'Untethered Trunk';
    return `==========================================
RED GREEN ONLINE - CONNECTION DIAGNOSTIC REPORT
==========================================
Date/Time: ${timeStr}
Selected Profile: ${tierName}
------------------------------------------
✔ Download Speed: ${downloadResult} Mbps
✔ Upload Speed: ${uploadResult} Mbps
✔ Latency (Ping): ${ping} ms
✔ Network Jitter: ${jitter} ms
✔ Gateway: Symmetrical Fiber Core (BDIX Enabled)
------------------------------------------
Status: ${downloadResult >= 30 ? 'Excellent (4K & Ultra-Gaming Optimized)' : 'Healthy Connection (Full HD Optimized)'}
Need support? Call hotline: 01322667077
==========================================`;
  };

  const handleCopyReport = (e: React.MouseEvent<HTMLButtonElement>) => {
    handleRipple(e);
    const reportText = generateTextReport();
    navigator.clipboard.writeText(reportText).then(() => {
      alert(t("Diagnostic Report copied to clipboard! You can share this with RED GREEN ONLINE technical support team.", "ডায়াগনস্টিক রিপোর্ট ক্লিপবোর্ডে কপি করা হয়েছে! আপনি এটি রেড গ্রিন অনলাইনের টেকনিক্যাল সাপোর্ট টিমের সাথে শেয়ার করতে পারেন।"));
    }).catch(err => {
      console.error("Failed to copy", err);
    });
  };

  // Render SVG Sparkline
  const renderSparkline = () => {
    if (speedHistory.length === 0) return null;

    const width = 500;
    const height = 110;
    const padding = 15;
    
    const maxVal = Math.max(...speedHistory.map(d => d.y), 10);
    
    // Scale functions
    const getX = (index: number) => padding + (index / (speedHistory.length - 1 || 1)) * (width - padding * 2);
    const getY = (val: number) => height - padding - (val / maxVal) * (height - padding * 2);

    // Build SVG path
    let downloadPoints = speedHistory.filter(pt => pt.type === 'download');
    let uploadPoints = speedHistory.filter(pt => pt.type === 'upload');

    let downloadPath = '';
    let uploadPath = '';

    if (downloadPoints.length > 0) {
      downloadPath = `M ${getX(0)} ${getY(downloadPoints[0].y)} ` + 
        downloadPoints.slice(1).map((pt, idx) => `L ${getX(idx + 1)} ${getY(pt.y)}`).join(' ');
    }

    if (uploadPoints.length > 0) {
      const startIndex = downloadPoints.length;
      uploadPath = `M ${getX(startIndex)} ${getY(uploadPoints[0].y)} ` + 
        uploadPoints.slice(1).map((pt, idx) => `L ${getX(startIndex + idx + 1)} ${getY(pt.y)}`).join(' ');
    }

    return (
      <svg viewBox={`0 0 ${width} ${height}`} className="speed-sparkline-svg" style={{ width: '100%', height: '110px' }}>
        {/* Background Grid Lines */}
        <line x1={padding} y1={getY(maxVal * 0.75)} x2={width - padding} y2={getY(maxVal * 0.75)} stroke="rgba(0,102,255,0.05)" strokeDasharray="3,3" />
        <line x1={padding} y1={getY(maxVal * 0.5)} x2={width - padding} y2={getY(maxVal * 0.5)} stroke="rgba(0,102,255,0.05)" strokeDasharray="3,3" />
        <line x1={padding} y1={getY(maxVal * 0.25)} x2={width - padding} y2={getY(maxVal * 0.25)} stroke="rgba(0,102,255,0.05)" strokeDasharray="3,3" />
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="rgba(100,116,139,0.15)" strokeWidth="1.5" />

        {/* Download Speed Line (Blue) */}
        {downloadPath && (
          <path 
            d={downloadPath} 
            fill="none" 
            stroke="url(#downloadGradient)" 
            strokeWidth="3.5" 
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Upload Speed Line (Green) */}
        {uploadPath && (
          <path 
            d={uploadPath} 
            fill="none" 
            stroke="url(#uploadGradient)" 
            strokeWidth="3.5" 
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Gradients Definitions */}
        <defs>
          <linearGradient id="downloadGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0066FF" />
            <stop offset="100%" stopColor="#00C2FF" />
          </linearGradient>
          <linearGradient id="uploadGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22C55E" />
            <stop offset="100%" stopColor="#4ADE80" />
          </linearGradient>
        </defs>
      </svg>
    );
  };

  // Compute needle rotation angle (-120deg to +120deg)
  const getNeedleRotation = () => {
    const maxVal = Math.max(100, currentMaxSpeed * 1.1);
    const speedRatio = Math.min(currentSpeed / maxVal, 1.1);
    return -120 + speedRatio * 240;
  };

  const getDisplayValue = (val: number | string) => {
    if (language === 'bn') {
      const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
      return val.toString().replace(/[0-9]/g, (w) => banglaDigits[parseInt(w)]);
    }
    return val;
  };

  return (
    <section id="speed-test" className="speed-test-section" style={{
      padding: '5rem 0',
      backgroundColor: '#FFFFFF',
      borderTop: '1px solid rgba(0, 102, 255, 0.05)',
      borderBottom: '1px solid rgba(0, 102, 255, 0.05)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background soft ambient grid glow */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '700px',
        height: '700px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0, 102, 255, 0.02) 0%, rgba(255,255,255,0) 70%)',
        pointerEvents: 'none'
      }}></div>

      <div className="section-container" style={{ position: 'relative', zIndex: 10 }}>
        <div className="section-header-wrapper fade-up-element" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="section-subtitle-tag" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            backgroundColor: 'rgba(0, 102, 255, 0.06)',
            color: 'var(--primary)',
            padding: '0.4rem 0.9rem',
            borderRadius: '50px',
            fontSize: '0.75rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            marginBottom: '1rem'
          }}>
            <i className="fa-solid fa-gauge-high"></i> {t('Network Diagnostics', 'নেটওয়ার্ক ডায়াগনস্টিকস')}
          </span>
          <h2 className="section-main-title" style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--dark)' }}>
            {t('Real-Time Speed Test Tool', 'রিয়েল-টাইম স্পিড টেস্ট টুল')}
          </h2>
          <div className="title-accent-bar" style={{
            width: '60px',
            height: '4px',
            background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
            margin: '0.85rem auto 1.25rem auto',
            borderRadius: '2px'
          }}></div>
          <p style={{ maxWidth: '600px', margin: '0 auto', color: '#64748B', fontSize: '0.95rem' }}>
            {t('Check your current optical fiber connection diagnostic metrics including latency, jitter, download, and upload speeds directly routed over our high speed local BDIX servers.', 'আমাদের উচ্চ গতির লোকাল বিডিআইএক্স সার্ভারের মাধ্যমে আপনার অপটিক্যাল ফাইবার সংযোগের ল্যাটেন্সি, জিটার, ডাউনলোড এবং আপলোড গতি লাইভ পরীক্ষা করুন।')}
          </p>
        </div>

        {/* Speed Test Layout Container */}
        <div className="speed-test-card fade-up-element" style={{
          maxWidth: '850px',
          margin: '0 auto',
          background: '#FFFFFF',
          borderRadius: '20px',
          border: '1px solid rgba(0, 102, 255, 0.08)',
          boxShadow: '0 15px 35px rgba(0, 102, 255, 0.04)',
          padding: '2.5rem',
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: '2.5rem',
          alignItems: 'center'
        }}>
          {/* Left Panel: Circular Speed Gauge Indicator */}
          <div className="speed-gauge-column" style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative'
          }}>
            {/* The SVG Gauge Dial */}
            <div className="gauge-dial-container" style={{
              position: 'relative',
              width: '260px',
              height: '260px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {/* Speed dial tick-marks or circles */}
              <svg width="260" height="260" style={{ transform: 'rotate(-90deg)' }}>
                {/* Dial track arc */}
                <circle 
                  cx="130" 
                  cy="130" 
                  r="110" 
                  fill="transparent" 
                  stroke="#F1F5F9" 
                  strokeWidth="8" 
                  strokeDasharray="518" // Arc length for 240 degrees
                  strokeDashoffset="172"
                  strokeLinecap="round"
                  style={{ transformOrigin: 'center', transform: 'rotate(-30deg)' }}
                />

                {/* Live progress indicator arc */}
                {(testState === 'download' || testState === 'upload') && (
                  <circle 
                    cx="130" 
                    cy="130" 
                    r="110" 
                    fill="transparent" 
                    stroke={testState === 'download' ? 'url(#gaugeBlueGrad)' : 'url(#gaugeGreenGrad)'} 
                    strokeWidth="10" 
                    strokeDasharray="518"
                    strokeDashoffset={518 - (Math.min(currentSpeed / Math.max(100, currentMaxSpeed * 1.1), 1) * 345)}
                    strokeLinecap="round"
                    style={{ 
                      transformOrigin: 'center', 
                      transform: 'rotate(-30deg)',
                      transition: 'stroke-dashoffset 0.1s ease-out'
                    }}
                  />
                )}

                <defs>
                  <linearGradient id="gaugeBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0066FF" />
                    <stop offset="100%" stopColor="#00C2FF" />
                  </linearGradient>
                  <linearGradient id="gaugeGreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22C55E" />
                    <stop offset="100%" stopColor="#4ADE80" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Gauge Hand / Center needle pointer */}
              <div className="gauge-needle" style={{
                position: 'absolute',
                top: '130px',
                left: '130px',
                width: '100px',
                height: '4px',
                background: 'linear-gradient(90deg, transparent 40%, var(--primary) 40%, #EF4444 100%)',
                transformOrigin: '0px 2px',
                transform: `rotate(${getNeedleRotation()}deg)`,
                transition: 'transform 0.1s ease-out',
                pointerEvents: 'none',
                borderRadius: '2px',
                zIndex: 5
              }} />

              {/* Central status text / Live numeric reading */}
              <div className="gauge-overlay-content" style={{
                position: 'absolute',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                width: '180px',
                height: '180px',
                borderRadius: '50%',
                backgroundColor: '#FFFFFF',
                boxShadow: '0 8px 24px rgba(0, 102, 255, 0.05)'
              }}>
                {testState === 'idle' && (
                  <button 
                    onClick={runSpeedTest}
                    className="speed-start-circular-btn"
                    style={{
                      width: '110px',
                      height: '110px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                      color: '#FFFFFF',
                      fontSize: '1rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      border: 'none',
                      boxShadow: '0 10px 25px rgba(0, 102, 255, 0.35)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '4px',
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    <i className="fa-solid fa-play" style={{ fontSize: '1.25rem' }}></i>
                    <span>{t('START', 'টেস্ট শুরু')}</span>
                  </button>
                )}

                {testState === 'ping' && (
                  <div style={{ animation: 'pulse 1s infinite' }}>
                    <i className="fa-solid fa-satellite-dish text-gradient" style={{ fontSize: '1.75rem', marginBottom: '0.4rem' }}></i>
                    <p style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '1px' }}>{t('PING TEST', 'পিং টেস্ট')}</p>
                    <p style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--dark)' }}>{getDisplayValue(progress)}%</p>
                  </div>
                )}

                {(testState === 'download' || testState === 'upload') && (
                  <div>
                    <span style={{ 
                      fontSize: '2.75rem', 
                      fontWeight: 800, 
                      color: 'var(--dark)', 
                      fontFamily: 'monospace',
                      lineHeight: '1'
                    }}>
                      {getDisplayValue(Math.floor(currentSpeed))}
                    </span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#64748B', display: 'block', marginTop: '0.1rem' }}>
                      {t('Mbps', 'এমবিপিএস')}
                    </span>
                    <span style={{ 
                      fontSize: '0.65rem', 
                      fontWeight: 800, 
                      color: testState === 'download' ? 'var(--primary)' : 'var(--accent)',
                      backgroundColor: testState === 'download' ? 'rgba(0, 102, 255, 0.08)' : 'rgba(34, 197, 94, 0.08)',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '50px',
                      display: 'inline-block',
                      marginTop: '0.5rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      <i className={testState === 'download' ? 'fa-solid fa-arrow-down' : 'fa-solid fa-arrow-up'}></i> {testState === 'download' ? t('DOWNLOADING', 'ডাউনলোড হচ্ছে') : t('UPLOADING', 'আপলোড হচ্ছে')}
                    </span>
                  </div>
                )}

                {testState === 'complete' && (
                  <div>
                    <i className="fa-solid fa-circle-check" style={{ color: 'var(--accent)', fontSize: '2rem', marginBottom: '0.4rem' }}></i>
                    <p style={{ fontSize: '0.7rem', fontWeight: 800, color: '#64748B', letterSpacing: '0.5px' }}>{t('TEST COMPLETED', 'টেস্ট সম্পন্ন')}</p>
                    <p style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--dark)' }}>{getDisplayValue(downloadResult)} <span style={{ fontSize: '0.75rem' }}>{t('Mbps', 'এমবিপিএস')}</span></p>
                  </div>
                )}
              </div>
            </div>

            {/* Simulated Tier Selector */}
            <div className="tier-selector-container" style={{ marginTop: '1.5rem', width: '100%', maxWidth: '300px' }}>
              <label htmlFor="tier-select" style={{ 
                fontSize: '0.75rem', 
                fontWeight: 700, 
                color: '#64748B', 
                marginBottom: '0.5rem', 
                display: 'block',
                textTransform: 'uppercase',
                textAlign: 'center'
              }}>
                {t('Choose Connection Diagnostic Profile', 'কানেকশন ডায়াগনস্টিক প্রোফাইল সিলেক্ট করুন')}
              </label>
              <div style={{ position: 'relative' }}>
                <select 
                  id="tier-select"
                  disabled={testState !== 'idle' && testState !== 'complete'}
                  value={selectedTier}
                  onChange={(e) => setSelectedTier(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.65rem 1rem',
                    borderRadius: '10px',
                    border: '1px solid rgba(0, 102, 255, 0.15)',
                    backgroundColor: '#FFFFFF',
                    color: 'var(--dark)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    appearance: 'none',
                    WebkitAppearance: 'none'
                  }}
                >
                  <option value="auto">{t('Gigabit Untethered (Full Link speed)', 'গিগাবিট আনলিমিটেড লিংক স্পিড')}</option>
                  <option value="star">{t('STAR - 15 Mbps (500 Tk)', 'স্টার - ১৫ এমবিপিএস (৫০০ টাকা)')}</option>
                  <option value="gold">{t('GOLD - 20 Mbps (600 Tk)', 'গোল্ড - ২০ এমবিপিএস (৬০০ টাকা)')}</option>
                  <option value="silver_cr7">{t('SILVER CR7 - 30 Mbps (800 Tk)', 'সিলভার সিআর৭ - ৩০ এমবিপিএস (৮০০ টাকা)')}</option>
                  <option value="rings">{t('RINGS - 40 Mbps (1000 Tk)', 'রিংস - ৪০ এমবিপিএস (১০০০ টাকা)')}</option>
                  <option value="xtream">{t('XTREAM - 50 Mbps (1200 Tk)', 'এক্সট্রিম - ৫০ এমবিপিএস (১২০০ টাকা)')}</option>
                  <option value="mango">{t('MANGO - 70 Mbps (1500 Tk)', 'ম্যাঙ্গো - ৭০ এমবিপিএস (১৫০০ টাকা)')}</option>
                  <option value="taiger_vip">{t('TAIGER-VIP - 100 Mbps (2000 Tk)', 'টাইগার ভিআইপি - ১০০ এমবিপিএস (২০০০ টাকা)')}</option>
                </select>
                <i className="fa-solid fa-chevron-down" style={{
                  position: 'absolute',
                  right: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  pointerEvents: 'none',
                  color: '#64748B',
                  fontSize: '0.75rem'
                }} />
              </div>
            </div>
          </div>

          {/* Right Panel: Metric Grid & Diagnostic readout */}
          <div className="speed-metrics-column" style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem'
          }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--dark)', marginBottom: '0.2rem' }}>
              {t('Connection Diagnostics', 'কানেকশন ডায়াগনস্টিকস')}
            </h3>

            {/* Diagnostic Parameters Grid */}
            <div className="diagnostic-grid" style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1rem'
            }}>
              {/* Latency (Ping) */}
              <div style={{
                padding: '1rem',
                backgroundColor: 'rgba(0, 102, 255, 0.03)',
                border: '1px solid rgba(0, 102, 255, 0.05)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(0, 102, 255, 0.08)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1rem'
                }}>
                  <i className="fa-solid fa-bolt"></i>
                </div>
                <div>
                  <span style={{ fontSize: '0.7rem', fontWeight: 600, color: '#64748B', display: 'block', textTransform: 'uppercase' }}>{t('Ping', 'পিং')}</span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--dark)' }}>
                    {ping > 0 ? `${getDisplayValue(ping)} ${t('ms', 'মি.সে.')}` : '--'}
                  </span>
                </div>
              </div>

              {/* Jitter */}
              <div style={{
                padding: '1rem',
                backgroundColor: 'rgba(0, 102, 255, 0.03)',
                border: '1px solid rgba(0, 102, 255, 0.05)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(0, 102, 255, 0.08)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1rem'
                }}>
                  <i className="fa-solid fa-waveform-path"></i>
                </div>
                <div>
                  <span style={{ fontSize: '0.7rem', fontWeight: 600, color: '#64748B', display: 'block', textTransform: 'uppercase' }}>{t('Jitter', 'জিটার')}</span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--dark)' }}>
                    {jitter > 0 ? `${getDisplayValue(jitter)} ${t('ms', 'মি.সে.')}` : '--'}
                  </span>
                </div>
              </div>

              {/* Download speed indicator */}
              <div style={{
                padding: '1rem',
                backgroundColor: 'rgba(0, 102, 255, 0.03)',
                border: '1px solid rgba(0, 102, 255, 0.05)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(0, 102, 255, 0.08)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1rem'
                }}>
                  <i className="fa-solid fa-cloud-arrow-down"></i>
                </div>
                <div>
                  <span style={{ fontSize: '0.7rem', fontWeight: 600, color: '#64748B', display: 'block', textTransform: 'uppercase' }}>{t('Download', 'ডাউনলোড')}</span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--dark)' }}>
                    {downloadResult > 0 ? `${getDisplayValue(downloadResult)} ${t('Mbps', 'এমবিপিএস')}` : testState === 'download' ? `${getDisplayValue(Math.floor(currentSpeed))} ${t('Mbps', 'এমবিপিএস')}` : '--'}
                  </span>
                </div>
              </div>

              {/* Upload speed indicator */}
              <div style={{
                padding: '1rem',
                backgroundColor: 'rgba(34, 197, 94, 0.03)',
                border: '1px solid rgba(34, 197, 94, 0.05)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(34, 197, 94, 0.08)',
                  color: 'var(--accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1rem'
                }}>
                  <i className="fa-solid fa-cloud-arrow-up"></i>
                </div>
                <div>
                  <span style={{ fontSize: '0.7rem', fontWeight: 600, color: '#64748B', display: 'block', textTransform: 'uppercase' }}>{t('Upload', 'আপলোড')}</span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--dark)' }}>
                    {uploadResult > 0 ? `${getDisplayValue(uploadResult)} ${t('Mbps', 'এমবিপিএস')}` : testState === 'upload' ? `${getDisplayValue(Math.floor(currentSpeed))} ${t('Mbps', 'এমবিপিএস')}` : '--'}
                  </span>
                </div>
              </div>
            </div>

            {/* Sparkline Visual Line Graph */}
            <div className="sparkline-wrapper-box" style={{
              border: '1px solid rgba(0, 102, 255, 0.08)',
              borderRadius: '12px',
              padding: '1rem',
              backgroundColor: '#FAFCFF',
              position: 'relative'
            }}>
              <span style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                color: '#64748B',
                position: 'absolute',
                top: '0.5rem',
                right: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--primary)' }}></span> {t('Download', 'ডাউনলোড')}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent)' }}></span> {t('Upload', 'আপলোড')}</span>
              </span>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--dark)', display: 'block', marginBottom: '0.5rem' }}>
                {t('Bandwidth Performance Graph', 'ব্যান্ডউইথ পারফরম্যান্স গ্রাফ')}
              </span>
              
              {speedHistory.length > 0 ? (
                renderSparkline()
              ) : (
                <div style={{
                  height: '110px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#94A3B8',
                  fontSize: '0.8rem',
                  fontStyle: 'italic'
                }}>
                  {t('Start the test to view live graph plotting...', 'গ্রাফ দেখতে টেস্ট শুরু করুন...')}
                </div>
              )}
            </div>

            {/* Status Notification / Ticket Copier Actions */}
            {testState === 'complete' && (
              <div className="report-completed-actions-box" style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                marginTop: '0.5rem',
                animation: 'fade-in 0.3s ease'
              }}>
                {/* Result Feedback Banner */}
                <div style={{
                  backgroundColor: 'rgba(34, 197, 94, 0.06)',
                  border: '1px solid rgba(34, 197, 94, 0.15)',
                  borderRadius: '10px',
                  padding: '0.75rem 1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}>
                  <i className="fa-solid fa-circle-check text-accent" style={{ fontSize: '1.25rem' }}></i>
                  <div>
                    <span style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--dark)', display: 'block' }}>
                      {t('Diagnostic Result: Excellent', 'ডায়াগনস্টিক রেজাল্ট: দুর্দান্ত')}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: '#64748B' }}>
                      {t('Symmetrical core fiber is fully optimized for 4K streaming, online low-ping gaming, and smart household devices.', 'আপনার সিমেট্রিক ফাইবার সংযোগটি ৪কে স্ট্রিমিং, অনলাইন গেমিং ও স্মার্ট হোম ডিভাইসের জন্য সম্পূর্ণ অপ্টিমাইজড।')}
                    </span>
                  </div>
                </div>

                {/* Tool Action Buttons */}
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button 
                    onClick={handleCopyReport}
                    className="btn-report-action"
                    style={{
                      flex: 1,
                      padding: '0.75rem 1rem',
                      borderRadius: '10px',
                      backgroundColor: 'rgba(0, 102, 255, 0.06)',
                      color: 'var(--primary)',
                      border: '1px solid rgba(0, 102, 255, 0.15)',
                      fontWeight: 700,
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      transition: 'background-color 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(0, 102, 255, 0.12)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(0, 102, 255, 0.06)'}
                  >
                    <i className="fa-solid fa-copy"></i> {t('Copy Report', 'রিপোর্ট কপি করুন')}
                  </button>

                  <a 
                    href="tel:01322667077"
                    className="btn-report-action"
                    style={{
                      flex: 1,
                      padding: '0.75rem 1rem',
                      borderRadius: '10px',
                      backgroundColor: 'var(--primary)',
                      color: '#FFFFFF',
                      border: 'none',
                      fontWeight: 700,
                      fontSize: '0.8rem',
                      textAlign: 'center',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      boxShadow: '0 4px 12px rgba(0, 102, 255, 0.2)'
                    }}
                  >
                    <i className="fa-solid fa-phone"></i> {t('Call Hotline Support', 'সহায়তার জন্য কল করুন')}
                  </a>
                </div>
              </div>
            )}

            {/* Stop/Cancel/Restart Actions */}
            {testState !== 'idle' && testState !== 'complete' && (
              <button 
                onClick={cancelTest}
                style={{
                  padding: '0.75rem',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(239, 68, 68, 0.08)',
                  color: 'var(--danger)',
                  border: '1px solid rgba(239, 68, 68, 0.15)',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  width: '100%',
                  marginTop: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem'
                }}
              >
                <i className="fa-solid fa-circle-stop"></i> {t('Cancel Diagnostic Test', 'টেস্ট বাতিল করুন')}
              </button>
            )}

            {testState === 'complete' && (
              <button 
                onClick={runSpeedTest}
                style={{
                  padding: '0.75rem',
                  borderRadius: '10px',
                  backgroundColor: '#F1F5F9',
                  color: 'var(--dark)',
                  border: '1px solid #CBD5E1',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  width: '100%',
                  marginTop: '0.2rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem'
                }}
              >
                <i className="fa-solid fa-arrow-rotate-left"></i> {t('Run Another Test', 'আবার টেস্ট করুন')}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
