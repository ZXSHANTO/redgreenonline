import React, { useState, useEffect, useRef } from 'react';
import { handleRipple } from './Header';

interface ContactProps {
  selectedPackage: string;
  comments: string;
  onClearSelection: () => void;
}

export default function Contact({ selectedPackage, comments, onClearSelection }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    package: '',
    comments: ''
  });

  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [statusMsg, setStatusMsg] = useState('');
  const [isHighlighting, setIsHighlighting] = useState(false);
  
  const selectRef = useRef<HTMLSelectElement>(null);
  const formCardRef = useRef<HTMLDivElement>(null);

  // Sync props to form state
  useEffect(() => {
    if (selectedPackage || comments) {
      setFormData(prev => ({
        ...prev,
        package: selectedPackage || prev.package,
        comments: comments || prev.comments
      }));

      // Trigger soft card zoom animation
      if (formCardRef.current) {
        formCardRef.current.style.transform = 'scale(1.02)';
        formCardRef.current.style.transition = 'transform 0.4s ease';
        setTimeout(() => {
          if (formCardRef.current) formCardRef.current.style.transform = 'scale(1)';
        }, 400);
      }

      // Highlight select box
      setIsHighlighting(true);
      if (selectRef.current) {
        selectRef.current.focus();
      }
      const highlightTimeout = setTimeout(() => {
        setIsHighlighting(false);
        // Clear selection in parent so user can select another if they wish
        onClearSelection();
      }, 1500);

      return () => clearTimeout(highlightTimeout);
    }
  }, [selectedPackage, comments, onClearSelection]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setFormStatus('submitting');
    setStatusMsg('Submitting credentials to local dispatcher...');

    setTimeout(() => {
      setFormStatus('success');
      setStatusMsg(`Thank you, ${formData.name}. A splicing engineer will contact you at ${formData.email} to verify line availability within 4-12 hours.`);
      
      // Reset form fields
      setFormData({
        name: '',
        email: '',
        phone: '',
        package: '',
        comments: ''
      });
    }, 1800);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <div className="section-header-wrapper fade-up-element">
          <span className="section-subtitle-tag"><i className="fa-solid fa-headset"></i> COMMENCE DEPLOYMENT</span>
          <h2 className="section-main-title">Establish Your Spliced Connection</h2>
          <div className="title-accent-bar"></div>
        </div>

        <div className="contact-layout">
          {/* Direct Info Left Cards */}
          <div className="contact-details-column fade-right-element">
            <h3 className="card-subtitle-main">Reach Out Instantly</h3>
            <p className="contact-intro-txt">Have technical queries or need dedicated commercial routes? Our local support engineers are active 24/7/365.</p>
            
            <div className="contact-info-list">
              {/* Card 1: Customer Phone */}
              <div className="contact-info-card">
                <div className="info-card-icon text-accent"><i className="fa-solid fa-phone-volume"></i></div>
                <div className="info-card-details">
                  <h4 className="info-card-title">Inbound Inquiries Line</h4>
                  <p className="info-card-value">01322667077</p>
                  <p className="info-card-sub">Pickup average is under 30 seconds</p>
                </div>
              </div>

              {/* Card 2: Support Email */}
              <div className="contact-info-card">
                <div className="info-card-icon text-secondary"><i className="fa-solid fa-envelope-open"></i></div>
                <div className="info-card-details">
                  <h4 className="info-card-title">Technical Support Core</h4>
                  <p className="info-card-value">redgreen5536@gmail.com</p>
                  <p className="info-card-sub">Active support ticket resolution feed</p>
                </div>
              </div>

              {/* Card 3: HQ Location */}
              <div className="contact-info-card">
                <div className="info-card-icon text-primary"><i className="fa-solid fa-map-location-dot"></i></div>
                <div className="info-card-details">
                  <h4 className="info-card-title">Regional Headquarters</h4>
                  <p className="info-card-value">Dhanmondi, Dhaka, Bangladesh</p>
                  <p className="info-card-sub">Visit for physical line contracts & hardware</p>
                </div>
              </div>
            </div>

            {/* SLA Commitment Sub-panel */}
            <div className="contact-sla-guarantee-box">
              <div className="sla-badge"><i className="fa-solid fa-clock-rotate-left"></i> SLA</div>
              <div className="sla-text-content">
                <h4 className="sla-title">4-Hour Response Guarantee</h4>
                <p className="sla-body">All commercial lines come standard with on-site fiber splicing crews dispatched immediately upon central link loss detections.</p>
              </div>
            </div>
          </div>

          {/* Splicing Connection Form Right Card */}
          <div className="contact-form-column fade-left-element">
            <div 
              className="glass-form-card contact-form-card" 
              id="contact-form-card"
              ref={formCardRef}
            >
              <h3 className="form-card-title">Fiber Splicing Registry</h3>
              <p className="form-card-subtitle">Fill out the credentials to register a line capacity audit in your building.</p>
              
              <form id="contact-installation-form" className="contact-installation-form" onSubmit={handleFormSubmit}>
                {/* Form Row: Name & Email */}
                <div className="form-field-group">
                  <div className="form-field-wrapper">
                    <label htmlFor="contact-name">Your Full Name <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      id="contact-name" 
                      name="name"
                      required 
                      placeholder="e.g. Sarah Montgomery" 
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-field-wrapper">
                    <label htmlFor="contact-email">Email Address <span className="text-danger">*</span></label>
                    <input 
                      type="email" 
                      id="contact-email" 
                      name="email"
                      required 
                      placeholder="e.g. sarah@devscale.com" 
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                {/* Form Row: Phone & Package Selection */}
                <div className="form-field-group">
                  <div className="form-field-wrapper">
                    <label htmlFor="contact-phone">Contact Telephone</label>
                    <input 
                      type="tel" 
                      id="contact-phone" 
                      name="phone"
                      placeholder="e.g. +1 (212) 555-1234" 
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-field-wrapper">
                    <label htmlFor="contact-package">Selected Architecture</label>
                    <div className="select-wrapper">
                      <select 
                        id="contact-package" 
                        name="package"
                        ref={selectRef}
                        value={formData.package}
                        onChange={handleInputChange}
                        style={isHighlighting ? {
                          boxShadow: '0 0 0 4px rgba(34, 197, 94, 0.25)',
                          borderColor: 'var(--accent)',
                          transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
                        } : {}}
                      >
                        <option value="">Please select an internet architecture...</option>
                        <option value="Home Starter - 50 Mbps">Home Starter - 50 Mbps</option>
                        <option value="Family Premium - 200 Mbps">Family Premium - 200 Mbps</option>
                        <option value="Gigabit Extreme - 1 Gbps">Gigabit Extreme - 1 Gbps</option>
                        <option value="SOHO Office - 150 Mbps">SOHO Office - 150 Mbps</option>
                        <option value="Corporate Dedicated - 500 Mbps">Corporate Dedicated - 500 Mbps</option>
                        <option value="Enterprise Custom">Enterprise Custom</option>
                      </select>
                      <i className="fa-solid fa-chevron-down select-chevron"></i>
                    </div>
                  </div>
                </div>

                {/* Form Row: Message Comments */}
                <div className="form-field-wrapper field-full-width">
                  <label htmlFor="contact-message">Additional Dispatch Instructions / Comments</label>
                  <textarea 
                    id="contact-message" 
                    name="comments"
                    rows={4} 
                    placeholder="Provide neighborhood zip codes or specific fiber splicing installation inquiries..."
                    value={formData.comments}
                    onChange={handleInputChange}
                  ></textarea>
                </div>

                {/* Form Submit Trigger Button */}
                <button 
                  type="submit" 
                  className="btn-submit-form" 
                  id="btn-submit-form"
                  disabled={formStatus === 'submitting'}
                  onClick={handleRipple}
                >
                  {formStatus === 'submitting' ? (
                    <>
                      <i className="fa-solid fa-circle-notch fa-spin"></i> Registering Splicing Core Request...
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-paper-plane"></i> Register Connection Request
                    </>
                  )}
                </button>
              </form>

              {formStatus !== 'idle' && (
                <div 
                  id="contact-form-status" 
                  className={`form-status-msg ${
                    formStatus === 'submitting' ? 'status-loading' : 'text-accent font-sans'
                  }`}
                  aria-live="polite"
                >
                  {formStatus === 'submitting' ? (
                    <>
                      <i className="fa-solid fa-spinner fa-spin text-secondary"></i> {statusMsg}
                    </>
                  ) : (
                    <div style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', border: '1px solid var(--accent)', padding: '1rem', borderRadius: '8px', marginTop: '1rem' }}>
                      <p style={{ fontWeight: 700 }}><i className="fa-solid fa-circle-check"></i> Connectivity Registered Successfully!</p>
                      <p style={{ fontSize: '0.8rem', color: '#475569', marginTop: '0.25rem' }}>{statusMsg}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
