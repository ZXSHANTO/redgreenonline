import { useState } from 'react';
import { FAQ_DATA } from '../data';
import { useLanguage } from '../context/LanguageContext';

export default function FAQ() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { t } = useLanguage();

  const handleToggle = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  const getTranslatedFAQ = (id: string, defaultQuestion: string, defaultAnswer: string) => {
    switch (id) {
      case "faq-item-1":
        return {
          question: t(defaultQuestion, "বিশুদ্ধ এফটিটিএইচ (FTTH) ফাইবার ইন্টারনেট সাধারণ ক্যাবল কোঅ্যাক্সিয়াল থেকে কীভাবে আলাদা?"),
          answer: t(defaultAnswer, "সাধারণ ক্যাবল ইন্টারনেট সংযোগের শেষ দূরত্বের জন্য তামা বা কোঅ্যাক্সিয়াল তার ব্যবহার করে, যা বায়ুমণ্ডলীয় হস্তক্ষেপ এবং গতি হ্রাসের শিকার হতে পারে। রেড গ্রিন অনলাইনের এফটিটিএইচ (ফাইবার-টু-দ্য-হোম) সরাসরি আপনার ঘর পর্যন্ত অপটিক্যাল নেটওয়ার্ক ইন্টারফেস বা কাঁচের ফাইবার ব্যবহার করে। এটি আলোর স্পন্দনের মাধ্যমে ডেটা স্থানান্তর করায় কোনো প্রকার সিগন্যাল ডিস্ট্রাকশন ছাড়াই রিয়েল আল্ট্রা-লো ল্যাটেন্সি এবং সিমেট্রিক স্পিড নিশ্চিত করে।")
        };
      case "faq-item-2":
        return {
          question: t(defaultQuestion, "রেড গ্রিন অনলাইন কি কোনো ডেটা ক্যাপ বা রাতের ব্যান্ডউইথ সীমাবদ্ধতা আরোপ করে?"),
          answer: t(defaultAnswer, "একেবারেই না। আমরা বিশ্বাস করি যে উচ্চ-গতির ইন্টারনেটে সবার অবাধ প্রবেশাধিকার থাকা উচিত। আমাদের কোনো নির্দিষ্ট সময়সীমা, গতি হ্রাস, বা দৈনিক/মাসিক ডাউনলোডের সীমাবদ্ধতা নেই। আপনার প্যাকেজের পুরো স্পিড আপনি যেকোনো সময় ২৪/৭/৩৬৫ উপভোগ করতে পারবেন।")
        };
      case "faq-item-3":
        return {
          question: t(defaultQuestion, "আমার প্রাঙ্গণে ফাইবার অপটিক সংযোগ স্থাপন করতে কতক্ষণ সময় লাগবে?"),
          answer: t(defaultAnswer, "সাধারণত ১ থেকে ২ ঘণ্টার মধ্যেই সমস্ত ইনস্টলেশন সম্পন্ন হয়। আমাদের দক্ষ টেকনিশিয়ান আপনার অ্যাপার্টমেন্ট বা ভবনে একটি কমপ্যাক্ট অপটিক্যাল নেটওয়ার্কিং টার্মিনাল স্থাপন করবেন, ডিরেক্ট ফাইবার কেবল যুক্ত করবেন, স্মার্ট রাউটার কনফিগার করবেন এবং সংযোগের কার্যক্ষমতা পরীক্ষার পর বুঝিয়ে দিয়ে আসবেন।")
        };
      case "faq-item-4":
        return {
          question: t(defaultQuestion, "আমি কি যেকোনো সময় আমার প্যাকেজ আপগ্রেড বা ডাউনগ্রেড করতে পারব?"),
          answer: t(defaultAnswer, "হ্যাঁ, রেড গ্রিন অনলাইন সম্পূর্ণ নমনীয় সাবস্ক্রিপশন মডেলে কাজ করে। আপনি আপনার ইউজার পোর্টাল থেকে অথবা আমাদের সাপোর্ট টিমে একটি সাধারণ ফোন কলের মাধ্যমে সরাসরি স্পিড পরিবর্তন করতে পারেন। কোনো অতিরিক্ত প্রশাসনিক চার্জ বা জরিমানা ছাড়াই তাৎক্ষণিকভাবে প্যাকেজ পরিবর্তন কার্যকর হয়।")
        };
      case "faq-item-5":
        return {
          question: t(defaultQuestion, "হোম-হোস্টিং বা নিজস্ব সার্ভারের জন্য কি স্ট্যাটিক আইপি অ্যাড্রেস পাওয়া যাবে?"),
          answer: t(defaultAnswer, "হ্যাঁ, আমাদের আবাসিক গ্রাহকরা সামান্য মাসিক ফি দিয়ে একটি রিয়েল স্ট্যাটিক আইপি (IPv4) সংযোগের আবেদন করতে পারেন। আর আমাদের কর্পোরেট এবং বিজনেস প্যাকেজগুলোতে স্ট্যাটিক আইপি সম্পূর্ণ ফ্রি-তে প্রদান করা হয়।")
        };
      default:
        return { question: defaultQuestion, answer: defaultAnswer };
    }
  };

  return (
    <section id="faq" className="faq-section">
      <div className="section-container">
        <div className="section-header-wrapper fade-up-element">
          <span className="section-subtitle-tag"><i className="fa-solid fa-circle-question"></i> {t('COMMON KNOWLEDGE', 'সাধারণ জিজ্ঞাসা')}</span>
          <h2 className="section-main-title">{t('Frequently Answered Queries', 'সচরাচর জিজ্ঞাসিত প্রশ্নসমূহ')}</h2>
          <div className="title-accent-bar"></div>
        </div>

        <div className="faq-accordion-container fade-up-element">
          {FAQ_DATA.map((item) => {
            const isExpanded = expandedId === item.id;
            const faq = getTranslatedFAQ(item.id, item.question, item.answer);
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
                  <span>{faq.question}</span>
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
                    <p>{faq.answer}</p>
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
