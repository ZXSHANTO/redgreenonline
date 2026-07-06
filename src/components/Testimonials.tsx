import { TESTIMONIALS_DATA } from '../data';

export default function Testimonials() {
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={`full-${i}`} className="fa-solid fa-star"></i>);
    }
    if (hasHalf) {
      stars.push(<i key="half" className="fa-solid fa-star-half-stroke"></i>);
    }
    return stars;
  };

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="section-container">
        <div className="section-header-wrapper fade-up-element">
          <span className="section-subtitle-tag"><i className="fa-solid fa-comment-dots"></i> CUSTOMER VOICE</span>
          <h2 className="section-main-title">Experiences on the Red Green Backbone</h2>
          <div className="title-accent-bar"></div>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS_DATA.map((item, idx) => {
            const isMiddlePopular = idx === 1; // Lucas Hanes card is "popular-card-border"
            return (
              <div 
                key={idx} 
                className={`testimonial-card ${isMiddlePopular ? 'popular-card-border' : ''} fade-up-element`}
              >
                <div className="rating-stars">
                  {renderStars(item.stars)}
                </div>
                <blockquote className="testimonial-quote">
                  "{item.quote}"
                </blockquote>
                <div className="testimonial-user-profile">
                  <div className="user-avatar-placeholder text-gradient">{item.avatarInitials}</div>
                  <div className="user-meta-details">
                    <p className="user-name-title">{item.name}</p>
                    <p className="user-role-label">{item.role}</p>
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
