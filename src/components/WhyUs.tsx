import { WHY_CHOOSE_US_ITEMS } from '../data';

export default function WhyUs() {
  return (
    <section id="why-choose-us" className="why-choose-us-section">
      <div className="section-container">
        <div className="section-header-wrapper fade-up-element">
          <span className="section-subtitle-tag"><i className="fa-solid fa-star"></i> PREMIUM ADVANTAGES</span>
          <h2 className="section-main-title">Why Red Green Online?</h2>
          <div className="title-accent-bar"></div>
        </div>

        <div className="why-grid">
          {WHY_CHOOSE_US_ITEMS.map((item, idx) => (
            <div key={idx} className="why-item-card fade-up-element hover-ripple">
              <div className="why-icon-box">
                <i className={item.icon}></i>
              </div>
              <h3 className="why-item-title">{item.title}</h3>
              <p className="why-item-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
