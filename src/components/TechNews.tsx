import React, { useState } from 'react';
import { TECH_NEWS_DATA, TechNewsItem } from '../data';
import { handleRipple } from './Header';
import { useLanguage } from '../context/LanguageContext';

export default function TechNews() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<TechNewsItem | null>(null);
  const { t } = useLanguage();

  const getTranslatedCategory = (category: string) => {
    switch (category) {
      case 'All':
        return t('All', 'সবগুলো');
      case 'Internet Tips':
        return t('Internet Tips', 'ইন্টারনেট টিপস');
      case 'ISP Updates':
        return t('ISP Updates', 'আইএসপি আপডেট');
      case 'Network Alerts':
        return t('Network Alerts', 'নেটওয়ার্ক অ্যালার্ট');
      case 'Symmetric Fiber':
        return t('Symmetric Fiber', 'সিমেট্রিক ফাইবার');
      default:
        return category;
    }
  };

  const getTranslatedTitle = (id: string, defaultTitle: string) => {
    switch (id) {
      case "news-1":
        return t(defaultTitle, "বাসার ওয়াই-ফাই স্পিড বাড়ানোর কৌশল: রাউটার রাখার সঠিক নিয়মনীতি");
      case "news-2":
        return t(defaultTitle, "বিডিআইএক্স (BDIX) কী: কেন লোকাল ট্রাফিক এত দ্রুত এবং বাফারলেস হয়");
      case "news-3":
        return t(defaultTitle, "আসন্ন পরিকল্পিত রক্ষণাবেক্ষণ: ঢাকা উত্তরে ফাইবার স্প্লাইসিং আপগ্রেড");
      case "news-4":
        return t(defaultTitle, "সিমেট্রিক ইন্টারনেটের সুবিধা: কেন আপলোড স্পিডও সমান গুরুত্বপূর্ণ");
      default:
        return defaultTitle;
    }
  };

  const getTranslatedExcerpt = (id: string, defaultExcerpt: string) => {
    switch (id) {
      case "news-1":
        return t(defaultExcerpt, "রাউটার ভুল জায়গায় রাখলে আপনার লোকাল কানেকশনের মান ৫০% পর্যন্ত কমে যেতে পারে। ঘরের ডেডজোনগুলো দূর করার সহজ নিয়মগুলো জেনে নিন।");
      case "news-2":
        return t(defaultExcerpt, "কখনো ভেবেছেন কেন কিছু ওয়েবসাইট ও সার্ভিস সাথে সাথে লোড হয়? বাংলাদেশ ইন্টারনেট এক্সচেঞ্জ (বিডিআইএক্স) এবং এর রাউটিং সিস্টেম সম্পর্কে জানুন।");
      case "news-3":
        return t(defaultExcerpt, "আমাদের গিগাবিট আবাসিক সংযোগ সম্প্রসারণের লক্ষ্যে আমরা স্থানীয় ফাইবার অপটিক নেটওয়ার্ক রক্ষণাবেক্ষণ করছি। আপনার এলাকা এর আওতাভুক্ত কি না দেখে নিন।");
      case "news-4":
        return t(defaultExcerpt, "অধিকাংশ ডিএসএল ও ক্যাবল ইন্টারনেট প্রদানকারী আপলোড স্পিড কমিয়ে রাখে। রিয়েল সিমেট্রিক অপটিক্যাল ফাইবার কীভাবে আপনার অভিজ্ঞতা বদলে দেবে তা জানুন।");
      default:
        return defaultExcerpt;
    }
  };

  const getTranslatedContent = (id: string, defaultContent: string) => {
    switch (id) {
      case "news-1":
        return t(defaultContent, `বাসার নেটওয়ার্ক সেটআপ করার সময় দেয়ালের উপাদান এবং রাউটারের অবস্থান অত্যন্ত গুরুত্বপূর্ণ ভূমিকা পালন করে। কাচ, কংক্রিট এবং ধাতব বস্তু সিগন্যাল প্রতিফলিত ও শোষণ করে। সর্বোচ্চ রেঞ্জ পাওয়ার জন্য সর্বদা আপনার রাউটারটিকে ঘরের মাঝখানে এবং কিছুটা উঁচুতে রাখুন, কোনো কোণ বা মাইক্রোওয়েভ ওভেনের পাশে রাখা থেকে বিরত থাকুন। এছাড়া ৫ গিগাহার্টজ (5 GHz) ব্যান্ড ব্যবহার করলে পাশের ফ্ল্যাটগুলোর নেটওয়ার্ক থেকে আসা সিগন্যাল ডিস্ট্রাকশন এড়ানো সম্ভব।`);
      case "news-2":
        return t(defaultContent, `বিডিআইএক্স (BDIX - Bangladesh Internet Exchange) স্থানীয় ইন্টারনেট সংযোগদাতাদের আন্তঃআইপি ট্রাফিক সরাসরি স্থানীয় সার্ভারের মাধ্যমে রাউট করতে সাহায্য করে, যার ফলে ডেটা প্যাকেট আন্তর্জাতিক আন্ডারসি ক্যাবল হয়ে ঘুরে আসতে হয় না। এটি ল্যাটেন্সি ১৫০ মিলি-সেকেন্ড থেকে কমিয়ে ৫ মিলি-সেকেন্ডের নিচে নিয়ে আসে! রেড গ্রিন অনলাইন সরাসরি উচ্চ গতির বিডিআইএক্স রাউটিং ট্রাংকের সাথে যুক্ত, তাই আপনার লোকাল ভিডিও স্ট্রিমিং, লোকাল ডাউনলোড এবং দেশীয় সার্ভার গেমিং হবে সম্পূর্ণ বাফারলেস ও তাৎক্ষণিক।`);
      case "news-3":
        return t(defaultContent, `নেটওয়ার্কের স্থায়িত্ব এবং কার্যক্ষমতা বাড়াতে আমাদের ইঞ্জিনিয়াররা ধানমন্ডি ও মিরপুর এলাকায় নিয়মিত কোর অপটিক্যাল স্প্লাইসিং ও লিংক মাইগ্রেশনের কাজ সম্পন্ন করবেন। গ্রাহকদের সাময়িক অসুবিধা কমাতে এই রক্ষণাবেক্ষণ কার্যক্রম ১২ জুলাই, ২০২৬ রাত ০২:০০ থেকে ভোর ০৫:০০ টা (বাংলাদেশ সময়) পর্যন্ত নির্ধারণ করা হয়েছে। এই সময়ে সংযোগ ১৫ মিনিটের কম সময়ের জন্য বিচ্ছিন্ন থাকতে পারে, তবে এটি পিক আওয়ারে নেটওয়ার্ক ব্যাকহল ৩০% পর্যন্ত বাড়িয়ে তুলবে।`);
      case "news-4":
        return t(defaultContent, `প্রচলিত ক্যাবল বা কপার কানেকশনে ডাউনলোডের গতি বেশি থাকলেও আপলোডের গতি অত্যন্ত কম থাকে। কিন্তু রিমোট মিটিং (জুম, টিম), বড় সাইজের ক্লাউড ব্যাকআপ, ভারী ভিডিও রেন্ডারিং এবং ইন্টারেক্টিভ অনলাইন গেমিংয়ের ক্ষেত্রে কম আপলোড স্পিড বড় বাধা হয়ে দাঁড়ায়। পিওর এফটিটিএইচ সিমেট্রিক ফাইবার সংযোগে আপনি পাবেন সমমানের আপলোড ও ডাউনলোড স্পিড, যা ঘরের একাধিক ব্যবহারকারী একসাথে সক্রিয় থাকলেও সংযোগকে রাখবে একদম স্থিতিশীল ও দ্রুতগতিসম্পন্ন।`);
      default:
        return defaultContent;
    }
  };

  const getTranslatedTag = (tag: string) => {
    switch (tag) {
      case 'Wi-Fi': return t('Wi-Fi', 'ওয়াই-ফাই');
      case 'Home Network': return t('Home Network', 'হোম নেটওয়ার্ক');
      case 'Router Tips': return t('Router Tips', 'রাউটার টিপস');
      case 'BDIX': return t('BDIX', 'বিডিআইএক্স');
      case 'Tech Guide': return t('Tech Guide', 'টেক গাইড');
      case 'Low Latency': return t('Low Latency', 'লো ল্যাটেন্সি');
      case 'Maintenance': return t('Maintenance', 'রক্ষণাবেক্ষণ');
      case 'Dhaka North': return t('Dhaka North', 'ঢাকা উত্তর');
      case 'Upgrades': return t('Upgrades', 'আপগ্রেড');
      case 'FTTH': return t('FTTH', 'এফটিটিএইচ');
      case 'Symmetric Speed': return t('Symmetric Speed', 'সিমেট্রিক স্পিড');
      case 'Remote Work': return t('Remote Work', 'রিমোট ওয়ার্ক');
      default: return tag;
    }
  };

  const getTranslatedDate = (date: string) => {
    if (date.includes("July 08, 2026")) return t("July 08, 2026", "০৮ জুলাই, ২০২৬");
    if (date.includes("July 04, 2026")) return t("July 04, 2026", "০৪ জুলাই, ২০২৬");
    if (date.includes("June 28, 2026")) return t("June 28, 2026", "২৮ জুন, ২০২৬");
    if (date.includes("June 20, 2026")) return t("June 20, 2026", "২০ জুন, ২০২৬");
    return date;
  };

  const getTranslatedReadTime = (time: string) => {
    if (time === "4 min read") return t("4 min read", "৪ মিনিট পড়া");
    if (time === "5 min read") return t("5 min read", "৫ মিনিট পড়া");
    if (time === "3 min read") return t("3 min read", "৩ মিনিট পড়া");
    return time;
  };

  // Extract unique categories
  const categories = ['All', ...Array.from(new Set(TECH_NEWS_DATA.map(item => item.category)))];

  // Filtered articles
  const filteredArticles = selectedCategory === 'All' 
    ? TECH_NEWS_DATA 
    : TECH_NEWS_DATA.filter(item => item.category === selectedCategory);

  // Helper for category colors (pill borders/backgrounds)
  const getCategoryStyles = (category: string) => {
    switch (category) {
      case 'Internet Tips':
        return { bg: 'rgba(0, 102, 255, 0.05)', text: '#0066FF', border: 'rgba(0, 102, 255, 0.15)' };
      case 'ISP Updates':
        return { bg: 'rgba(245, 158, 11, 0.05)', text: '#F59E0B', border: 'rgba(245, 158, 11, 0.15)' };
      case 'Network Alerts':
        return { bg: 'rgba(239, 68, 68, 0.05)', text: '#EF4444', border: 'rgba(239, 68, 68, 0.15)' };
      case 'Symmetric Fiber':
        return { bg: 'rgba(34, 197, 94, 0.05)', text: '#22C55E', border: 'rgba(34, 197, 94, 0.15)' };
      default:
        return { bg: 'rgba(100, 116, 139, 0.05)', text: '#64748B', border: 'rgba(100, 116, 139, 0.15)' };
    }
  };

  return (
    <section id="tech-news" className="tech-news-section" style={{
      padding: '5rem 0',
      backgroundColor: '#F8FAFC',
      borderBottom: '1px solid rgba(0, 102, 255, 0.05)'
    }}>
      <div className="section-container">
        {/* Section Header */}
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
            <i className="fa-solid fa-newspaper"></i> {t('Knowledge Hub', 'জ্ঞান ভাণ্ডার')}
          </span>
          <h2 className="section-main-title" style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--dark)' }}>
            {t('Tech Tips & ISP News', 'টেক টিপস ও আইএসপি নিউজ')}
          </h2>
          <div className="title-accent-bar" style={{
            width: '60px',
            height: '4px',
            background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
            margin: '0.85rem auto 1.25rem auto',
            borderRadius: '2px'
          }}></div>
          <p style={{ maxWidth: '600px', margin: '0 auto', color: '#64748B', fontSize: '0.95rem' }}>
            {t('Stay informed with the latest tips to optimize your smart home network connectivity, BDIX speed secrets, and scheduled network health notifications.', 'আপনার স্মার্ট হোমের নেটওয়ার্ক সংযোগ অপ্টিমাইজ করার টিপস, বিডিআইএক্স স্পিডের গোপন রহস্য এবং পরিকল্পিত নেটওয়ার্ক আপডেট সম্পর্কিত সর্বশেষ তথ্যের সাথে যুক্ত থাকুন।')}
          </p>

          {/* Dynamic Filter Pills */}
          <div className="news-filters-wrapper" style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.75rem',
            marginTop: '2rem'
          }}>
            {categories.map(cat => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={(e) => {
                    handleRipple(e);
                    setSelectedCategory(cat);
                  }}
                  className={`news-filter-pill ${isActive ? 'active' : ''}`}
                  style={{
                    padding: '0.5rem 1.25rem',
                    borderRadius: '50px',
                    border: '1px solid',
                    borderColor: isActive ? 'var(--primary)' : 'rgba(100, 116, 139, 0.15)',
                    backgroundColor: isActive ? 'var(--primary)' : '#FFFFFF',
                    color: isActive ? '#FFFFFF' : '#475569',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    boxShadow: isActive ? '0 4px 12px rgba(0, 102, 255, 0.15)' : 'none'
                  }}
                >
                  {cat === 'All' && <i className="fa-solid fa-list-check" style={{ marginRight: '6px' }}></i>}
                  {cat === 'Internet Tips' && <i className="fa-solid fa-lightbulb" style={{ marginRight: '6px' }}></i>}
                  {cat === 'ISP Updates' && <i className="fa-solid fa-server" style={{ marginRight: '6px' }}></i>}
                  {cat === 'Network Alerts' && <i className="fa-solid fa-triangle-exclamation" style={{ marginRight: '6px' }}></i>}
                  {cat === 'Symmetric Fiber' && <i className="fa-solid fa-arrows-up-down" style={{ marginRight: '6px' }}></i>}
                  {getTranslatedCategory(cat)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tech News Cards Grid */}
        <div className="tech-news-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
          marginTop: '2rem'
        }}>
          {filteredArticles.map(article => {
            const colors = getCategoryStyles(article.category);
            return (
              <article
                key={article.id}
                className="tech-news-card fade-up-element"
                style={{
                  background: '#FFFFFF',
                  border: '1px solid rgba(0, 102, 255, 0.06)',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: '0 10px 30px rgba(0, 102, 255, 0.02)',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                }}
              >
                {/* Header graphic representing the category */}
                <div style={{
                  padding: '1.75rem',
                  background: `linear-gradient(135deg, ${colors.bg} 0%, rgba(255,255,255,0) 100%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderBottom: '1px solid rgba(100, 116, 139, 0.05)'
                }}>
                  <div style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    backgroundColor: colors.bg,
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.25rem'
                  }}>
                    <i className={article.icon}></i>
                  </div>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    color: colors.text,
                    backgroundColor: colors.bg,
                    border: `1px solid ${colors.border}`,
                    padding: '0.25rem 0.6rem',
                    borderRadius: '50px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    {getTranslatedCategory(article.category)}
                  </span>
                </div>

                {/* Card Content body */}
                <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.75rem', color: '#94A3B8', marginBottom: '0.75rem' }}>
                    <span><i className="fa-regular fa-calendar" style={{ marginRight: '4px' }}></i> {getTranslatedDate(article.date)}</span>
                    <span>•</span>
                    <span><i className="fa-regular fa-clock" style={{ marginRight: '4px' }}></i> {getTranslatedReadTime(article.readTime)}</span>
                  </div>

                  <h3 style={{
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    lineHeight: '1.4',
                    color: 'var(--dark)',
                    marginBottom: '0.75rem',
                    cursor: 'pointer',
                    transition: 'color 0.2s'
                  }}
                  onClick={() => setActiveArticle(article)}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--dark)'}
                  >
                    {getTranslatedTitle(article.id, article.title)}
                  </h3>

                  <p style={{
                    fontSize: '0.85rem',
                    color: '#64748B',
                    lineHeight: '1.6',
                    marginBottom: '1.25rem',
                    flex: 1
                  }}>
                    {getTranslatedExcerpt(article.id, article.excerpt)}
                  </p>

                  {/* Tags list */}
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.4rem',
                    marginBottom: '1.25rem'
                  }}>
                    {article.tags.map(tag => (
                      <span key={tag} style={{
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        color: '#64748B',
                        backgroundColor: '#F1F5F9',
                        padding: '0.15rem 0.5rem',
                        borderRadius: '4px'
                      }}>
                        #{getTranslatedTag(tag)}
                      </span>
                    ))}
                  </div>

                  {/* Read More button */}
                  <button
                    onClick={(e) => {
                      handleRipple(e);
                      setActiveArticle(article);
                    }}
                    style={{
                      width: '100%',
                      padding: '0.65rem',
                      borderRadius: '8px',
                      backgroundColor: '#F1F5F9',
                      border: 'none',
                      color: 'var(--dark)',
                      fontWeight: 700,
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      transition: 'background-color 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(0, 102, 255, 0.08)';
                      e.currentTarget.style.color = 'var(--primary)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#F1F5F9';
                      e.currentTarget.style.color = 'var(--dark)';
                    }}
                  >
                    <span>{t('Read Article', 'নিবন্ধটি পড়ুন')}</span>
                    <i className="fa-solid fa-arrow-right" style={{ fontSize: '0.75rem' }}></i>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Elegant Modal Backdrop and Overlay */}
        {activeArticle && (
          <div 
            onClick={() => setActiveArticle(null)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.6)',
              backdropFilter: 'blur(4px)',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
              animation: 'fade-in 0.2s ease-out'
            }}
          >
            <div 
              onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking card body
              style={{
                width: '100%',
                maxWidth: '650px',
                backgroundColor: '#FFFFFF',
                borderRadius: '20px',
                border: '1px solid rgba(0, 102, 255, 0.1)',
                boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.25)',
                overflow: 'hidden',
                animation: 'zoom-in 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)'
              }}
            >
              {/* Modal Header */}
              <div style={{
                padding: '1.5rem 2rem',
                backgroundColor: '#F8FAFC',
                borderBottom: '1px solid #E2E8F0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <i className={activeArticle.icon} style={{ color: getCategoryStyles(activeArticle.category).text, fontSize: '1.15rem' }}></i>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    color: getCategoryStyles(activeArticle.category).text,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    {getTranslatedCategory(activeArticle.category)}
                  </span>
                </div>
                <button 
                  onClick={() => setActiveArticle(null)}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: '#E2E8F0',
                    border: 'none',
                    color: '#475569',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#CBD5E1'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#E2E8F0'}
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>

              {/* Modal Content */}
              <div style={{ padding: '2rem', maxHeight: '70vh', overflowY: 'auto' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.8rem', color: '#94A3B8', marginBottom: '1rem' }}>
                  <span><i className="fa-regular fa-calendar"></i> {getTranslatedDate(activeArticle.date)}</span>
                  <span>•</span>
                  <span><i className="fa-regular fa-clock"></i> {getTranslatedReadTime(activeArticle.readTime)}</span>
                </div>

                <h2 style={{
                  fontSize: '1.5rem',
                  fontWeight: 800,
                  lineHeight: '1.3',
                  color: 'var(--dark)',
                  marginBottom: '1.25rem'
                }}>
                  {getTranslatedTitle(activeArticle.id, activeArticle.title)}
                </h2>

                <blockquote style={{
                  borderLeft: '4px solid var(--primary)',
                  paddingLeft: '1rem',
                  color: '#475569',
                  fontStyle: 'italic',
                  fontSize: '0.95rem',
                  marginBottom: '1.5rem',
                  lineHeight: '1.6'
                }}>
                  {getTranslatedExcerpt(activeArticle.id, activeArticle.excerpt)}
                </blockquote>

                <div style={{
                  fontSize: '0.95rem',
                  color: '#334155',
                  lineHeight: '1.7',
                  whiteSpace: 'pre-line'
                }}>
                  {getTranslatedContent(activeArticle.id, activeArticle.content)}
                </div>

                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  marginTop: '2rem',
                  borderTop: '1px solid #E2E8F0',
                  paddingTop: '1.25rem'
                }}>
                  {activeArticle.tags.map(tag => (
                    <span key={tag} style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: 'var(--primary)',
                      backgroundColor: 'rgba(0, 102, 255, 0.05)',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '6px'
                    }}>
                      #{getTranslatedTag(tag)}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Footer */}
              <div style={{
                padding: '1.25rem 2rem',
                backgroundColor: '#F8FAFC',
                borderTop: '1px solid #E2E8F0',
                display: 'flex',
                justifyContent: 'flex-end'
              }}>
                <button
                  onClick={() => setActiveArticle(null)}
                  style={{
                    padding: '0.6rem 1.5rem',
                    borderRadius: '8px',
                    backgroundColor: 'var(--primary)',
                    color: '#FFFFFF',
                    border: 'none',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(0, 102, 255, 0.2)'
                  }}
                >
                  {t('Close Article', 'আর্টিকেল বন্ধ করুন')}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
