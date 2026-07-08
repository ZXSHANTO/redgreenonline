import { TESTIMONIALS_DATA } from '../data';
import { useLanguage } from '../context/LanguageContext';

export default function Testimonials() {
  const { t } = useLanguage();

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

  const getTranslatedName = (name: string) => {
    switch (name) {
      case "Sarah Montgomery":
        return t("Sarah Montgomery", "সারাহ মন্টগোমারি");
      case "Lucas Hanes":
        return t("Lucas Hanes", "লুকাস হ্যানেস");
      case "Elena Kovalyova":
        return t("Elena Kovalyova", "এলেনা কোভালিওভা");
      default:
        return name;
    }
  };

  const getTranslatedRole = (role: string) => {
    switch (role) {
      case "CTO, DevScale Software Inc.":
        return t("CTO, DevScale Software Inc.", "সিটিও, ডেভস্কেল সফটওয়্যার ইনক.");
      case "Interactive Streamer & Creator":
        return t("Interactive Streamer & Creator", "ইন্টারেক্টিভ স্ট্রিমার ও ক্রিয়েটর");
      case "Homeowner, Brooklyn":
        return t("Homeowner, Dhaka", "গৃহিণী, ঢাকা");
      default:
        return role;
    }
  };

  const getTranslatedQuote = (name: string, quote: string) => {
    switch (name) {
      case "Sarah Montgomery":
        return t(quote, "আমরা আমাদের পুরো রিমোট টিমকে রেড গ্রিন অনলাইনের ৫০০ এমবিপিএস সিমেট্রিক প্যাকেজে নিয়ে এসেছি। এখন আমাদের ভার্চুয়াল কাজের পরিবেশ কোনো বাফারিং ছাড়াই লোড হয়। যে ডেভেলপমেন্ট ডেপ্লয়মেন্ট আগে ২০ মিনিট সময় নিত, তা এখন ২ মিনিটেরও কম সময়ে সম্পন্ন হয়। ল্যাটেন্সি সত্যিই দুর্দান্ত!");
      case "Lucas Hanes":
        return t(quote, "একজন পেশাদার ৪কে কনটেন্ট ক্রিয়েটর এবং লাইভ স্ট্রিমার হিসেবে আমাকে আগের ইন্টারনেট লাইনে অনবরত স্পিড ড্রপের সমস্যায় পড়তে হতো। রেড গ্রিন অনলাইনের গিগাবিট প্ল্যানে আমার লাইভ স্ট্রিম অত্যন্ত মসৃণ থাকে, একটি ফ্রেমও ড্রপ হয় না। তাদের ফ্ল্যাট-রেট বিলিং অত্যন্ত স্বচ্ছ।");
      case "Elena Kovalyova":
        return t(quote, "সহজ, নির্ভরযোগ্য এবং চমৎকার সেবা। আমি মুভি স্ট্রিমিং এবং বাইরে পরিবারের সাথে কথা বলার জন্য তাদের ৫০ এমবিপিএস সংযোগটি ব্যবহার করছি। গত বছর সংযোগ নেওয়ার পর থেকে এটি একবারের জন্যও ডাউন হয়নি। তাদের কাস্টমার সার্ভিসও দারুণ!");
      default:
        return quote;
    }
  };

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="section-container">
        <div className="section-header-wrapper fade-up-element">
          <span className="section-subtitle-tag"><i className="fa-solid fa-comment-dots"></i> {t('CUSTOMER VOICE', 'গ্রাহকের মতামত')}</span>
          <h2 className="section-main-title">{t('Experiences on the Red Green Backbone', 'রেড গ্রিন ব্যাকবোনে গ্রাহকের অভিজ্ঞতা')}</h2>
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
                  "{getTranslatedQuote(item.name, item.quote)}"
                </blockquote>
                <div className="testimonial-user-profile">
                  <div className="user-avatar-placeholder text-gradient">{item.avatarInitials}</div>
                  <div className="user-meta-details">
                    <p className="user-name-title">{getTranslatedName(item.name)}</p>
                    <p className="user-role-label">{getTranslatedRole(item.role)}</p>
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
