import { WHY_CHOOSE_US_ITEMS } from '../data';
import { useLanguage } from '../context/LanguageContext';

export default function WhyUs() {
  const { t } = useLanguage();

  const getTranslatedTitle = (title: string) => {
    switch (title) {
      case "FTTH Pure Glass Fiber":
        return t("FTTH Pure Glass Fiber", "এফটিটিএইচ পিওর গ্লাস ফাইবার");
      case "Symmetric Bandwidth":
        return t("Symmetric Bandwidth", "সিমেট্রিক ব্যান্ডউইথ");
      case "99.9% Uptime SLA":
        return t("99.9% Uptime SLA", "৯৯.৯% আপটাইম SLA");
      case "No Bots. Real Experts.":
        return t("No Bots. Real Experts.", "রোবট নয়, সরাসরি বিশেষজ্ঞ");
      case "Flat Rate Billing":
        return t("Flat Rate Billing", "ফ্ল্যাট রেট বিলিং");
      case "Smart Home Optimization":
        return t("Smart Home Optimization", "স্মার্ট হোম অপ্টিমাইজেশন");
      default:
        return title;
    }
  };

  const getTranslatedDesc = (title: string, desc: string) => {
    switch (title) {
      case "FTTH Pure Glass Fiber":
        return t(desc, "সাধারণ ক্যাবল ব্রডব্যান্ডের মতো তামা ও ফাইবারের মিশ্রণ না করে, আমরা সরাসরি আপনার রাউটারে পিওর ফাইবার অপটিক লাইন সংযোগ করি, যা ল্যাগ সম্পূর্ণ দূর করে।");
      case "Symmetric Bandwidth":
        return t(desc, "ডাউনলোডের মতোই দ্রুতগতিতে ছবি, ভিডিও ও ফাইল আপলোড করুন। দূরবর্তী কাজ, ব্যাকআপ সিস্টেম, ভিডিও কল ও লাইভ স্ট্রিমারদের জন্য চমৎকার সুবিধা।");
      case "99.9% Uptime SLA":
        return t(desc, "আমাদের নেটওয়ার্ক ব্যাকবোনে সক্রিয় অটো-হিলিং প্রযুক্তি রয়েছে। কোনো ফাইবার লাইন কাটা পড়লে আমাদের ট্রাফিক সংযোগ সচল রাখতে স্বয়ংক্রিয়ভাবে রিডাইরেক্ট হয়।");
      case "No Bots. Real Experts.":
        return t(desc, "আমাদের কাস্টমার হেল্প ডেস্কে কল করলে আপনি কোনো কম্পিউটারাইজড জবাব পাবেন না, বরং সরাসরি মানুষের সাথে কথা বলবেন। ৩০ সেকেন্ডের মধ্যে কল রিসিভ করা হয়।");
      case "Flat Rate Billing":
        return t(desc, "প্যাকেজের নির্ধারিত মূল্যই আপনার বিলের শেষ কথা। কোনো করপোরেট হিডেন চার্জ নেই, কোনো মডেম ফি বা অনাকাঙ্ক্ষিত বিলের ঝামেলা নেই।");
      case "Smart Home Optimization":
        return t(desc, "আমাদের রাউটার স্বয়ংক্রিয়ভাবে ফ্রিকোয়েন্সি নিয়ন্ত্রণ করে। আপনার ঘরের স্মার্ট ডিভাইসগুলো লো ফ্রিকোয়েন্সিতে এবং কাজের ডিভাইসগুলো মূল স্পিডে সংযুক্ত থাকবে।");
      default:
        return desc;
    }
  };

  return (
    <section id="why-choose-us" className="why-choose-us-section">
      <div className="section-container">
        <div className="section-header-wrapper fade-up-element">
          <span className="section-subtitle-tag"><i className="fa-solid fa-star"></i> {t('PREMIUM ADVANTAGES', 'প্রিমিয়াম সুবিধাসমূহ')}</span>
          <h2 className="section-main-title">{t('Why Red Green Online?', 'কেন রেড গ্রিন অনলাইন?')}</h2>
          <div className="title-accent-bar"></div>
        </div>

        <div className="why-grid">
          {WHY_CHOOSE_US_ITEMS.map((item, idx) => (
            <div key={idx} className="why-item-card fade-up-element hover-ripple">
              <div className="why-icon-box">
                <i className={item.icon}></i>
              </div>
              <h3 className="why-item-title">{getTranslatedTitle(item.title)}</h3>
              <p className="why-item-desc">{getTranslatedDesc(item.title, item.desc)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
