export default function Map() {
  return (
    <section id="map-section" className="map-section" aria-label="Our physical location map">
      <div className="map-outer-container">
        {/* Responsive Google Maps Embed */}
        <div className="map-iframe-wrapper">
          <iframe 
            src="https://maps.google.com/maps?q=Dhanmondi,%20Dhaka,%20Bangladesh&t=&z=15&ie=UTF8&iwloc=&output=embed" 
            className="map-iframe" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Red Green Online Headquarters physical map location at Dhanmondi, Dhaka"
            id="office-map-iframe"
          ></iframe>
        </div>

        {/* Floating Glassmorphic Location Info Overlaid Card */}
        <div className="map-info-floating-card zoom-effect fade-up-element">
          <div className="location-card-header">
            <span className="location-active-status-dot animate-flicker"></span> Visit Our Office Desk
          </div>
          <h4 className="location-card-title">Dhanmondi Head Office</h4>
          <p className="location-card-address">Dhanmondi, Dhaka, Bangladesh</p>
          
          <div className="office-operating-hours-list">
            <div className="hours-row">
              <span className="days-col">Monday - Friday</span>
              <span className="time-col text-accent">08:00 AM - 08:00 PM</span>
            </div>
            <div className="hours-row">
              <span className="days-col">Saturday</span>
              <span className="time-col text-secondary">09:00 AM - 05:00 PM</span>
            </div>
            <div className="hours-row">
              <span className="days-col">Sunday</span>
              <span className="time-col text-muted">Closed for Maintenance</span>
            </div>
          </div>

          <div className="office-facilities-tags">
            <span className="facility-tag"><i className="fa-solid fa-wifi text-accent"></i> Free Fiber Trials</span>
            <span className="facility-tag"><i className="fa-solid fa-arrows-rotate text-secondary"></i> Router Swap Desk</span>
            <span className="facility-tag"><i className="fa-solid fa-screwdriver-wrench text-primary"></i> Splicing Demos</span>
          </div>
        </div>
      </div>
    </section>
  );
}
