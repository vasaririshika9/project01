import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import ContentCard from '../../components/ContentCard/ContentCard';
import SessionGuide from '../../components/SessionGuide/SessionGuide';
import SessionOrbit from '../../components/SessionOrbit/SessionOrbit';
import { getCategories, getPickedForSession } from '../../services/api';
import { useSession } from '../../context/SessionContext';
import './Home.css';

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [pickedItems, setPickedItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const { 
    detectIntent, 
    advanceStage, 
    toggleComparisonItem,
    isItemInComparison,
    sessionGuideVisible 
  } = useSession();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [cats, picked] = await Promise.all([
          getCategories(),
          getPickedForSession()
        ]);
        setCategories(cats);
        setPickedItems(picked);
      } catch (err) {
        console.error('Failed to load home data:', err);
        setError('Failed to load data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleCategoryClick = (category) => {
    const catId = typeof category === 'string' ? category : category.id || category.name.toLowerCase();
    detectIntent(catId);
    advanceStage('exploring');
    navigate(`/explore/${catId}`);
  };

  return (
    <div className="home-page">
      <Navbar />
      <div className="container" style={{ paddingTop: 'var(--navbar-height)' }}>
        
        {/* Hero Section */}
        <section className="home__hero animate-fade-in-up">
          <div className="home__hero-badge">🧠 INTENT-DRIVEN ENTERTAINMENT PLATFORM</div>
          <h1 className="home__greeting">Welcome back, Alex <span className="emoji-wave">👋</span></h1>
          <p className="home__subtitle">What are you in the mood for this session?</p>
          
          {/* Quick Flow Orbit Widget */}
          <div className="home__orbit-banner glass-card">
            <div className="orbit-banner-text">
              <span className="orbit-banner-tag">SEAMLESS USER FLOW</span>
              <h3>IntentFlow Journey</h3>
              <p>We detect your session intent, highlight relevant options, and guide you with zero friction.</p>
              
              <div className="orbit-quick-actions">
                <button className="btn-hero-primary" onClick={() => handleCategoryClick('sports')}>
                  ⚽ Explore Football Matches
                </button>
                <button className="btn-hero-secondary" onClick={() => navigate('/compare')}>
                  ⚖️ Compare Top Fixtures
                </button>
              </div>
            </div>
            <div className="orbit-banner-visual">
              <SessionOrbit currentStage="intent" />
            </div>
          </div>
        </section>

        {/* Personalized Categories */}
        <section className="home__section">
          <div className="section-header-row">
            <div>
              <h2 className="home__section-title">Your Categories</h2>
              <p className="home__section-desc">Personalized for your entertainment preferences</p>
            </div>
            <Link to="/discover" className="link-view-all">Browse all categories →</Link>
          </div>

          {loading ? (
            <div className="home__categories-grid">
              {[1, 2, 3, 4, 5].map((i) => <div key={i} className="skeleton-card glass-card"></div>)}
            </div>
          ) : error ? (
            <div className="home__error glass-card">{error}</div>
          ) : (
            <div className="home__categories-grid stagger-children">
              {categories.map((cat) => (
                <div key={cat.id} className="home__category-wrapper" onClick={() => handleCategoryClick(cat)}>
                  <CategoryCard category={cat} />
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Picked for this session */}
        <section className="home__section">
          <div className="section-header-row">
            <div>
              <h2 className="home__section-title">
                Picked for this session <span>✨</span>
              </h2>
              <p className="home__section-desc">Based on your recent in-session activity and intent signals</p>
            </div>
            <span className="safety-note-pill">🛡️ Protections Active</span>
          </div>

          {loading ? (
            <div className="home__content-row">
              {[1, 2, 3].map((i) => <div key={i} className="skeleton-card glass-card"></div>)}
            </div>
          ) : error ? (
            <div className="home__error glass-card">{error}</div>
          ) : (
            <div className="home__content-row stagger-children">
              {pickedItems.map((item) => {
                const inCompare = isItemInComparison(item.id);
                return (
                  <div key={item.id} className="home__content-wrapper">
                    <ContentCard 
                      item={item} 
                      showCompareBtn={true}
                      isCompared={inCompare}
                      onCompare={(e) => {
                        if (e && e.stopPropagation) e.stopPropagation();
                        toggleComparisonItem(item);
                      }}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </section>

      </div>

      {sessionGuideVisible && <SessionGuide />}
    </div>
  );
};

export default Home;
