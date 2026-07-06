import { useState } from 'react';
import { FAQ_DATA } from '../data';

export default function FAQ() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="faq-section">
      <div className="section-container">
        <div className="section-header-wrapper fade-up-element">
          <span className="section-subtitle-tag"><i className="fa-solid fa-circle-question"></i> COMMON KNOWLEDGE</span>
          <h2 className="section-main-title">Frequently Answered Queries</h2>
          <div className="title-accent-bar"></div>
        </div>

        <div className="faq-accordion-container fade-up-element">
          {FAQ_DATA.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <div 
                key={item.id} 
                className={`faq-item ${isExpanded ? 'active' : ''}`} 
                id={item.id}
              >
                <button 
                  className="faq-question-btn" 
                  id={`faq-question-btn-${item.id}`} 
                  aria-expanded={isExpanded} 
                  aria-controls={`faq-answer-${item.id}`}
                  onClick={() => handleToggle(item.id)}
                >
                  <span>{item.question}</span>
                  <span className="faq-chevron-icon">
                    <i className={`fa-solid fa-chevron-down`} style={{
                      transform: isExpanded ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.3s ease'
                    }}></i>
                  </span>
                </button>
                <div 
                  className="faq-answer-wrapper" 
                  id={`faq-answer-${item.id}`} 
                  aria-labelledby={`faq-question-btn-${item.id}`}
                  style={{
                    maxHeight: isExpanded ? '300px' : '0px',
                    opacity: isExpanded ? 1 : 0,
                    overflow: 'hidden',
                    transition: 'max-height 0.35s ease, opacity 0.35s ease'
                  }}
                >
                  <div className="faq-answer-content">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
