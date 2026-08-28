import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import SessionGuide from '../../components/SessionGuide/SessionGuide';
import SafetyIndicator from '../../components/SafetyIndicator/SafetyIndicator';
import { getContentById, getContent } from '../../services/api';
import { useSession } from '../../context/SessionContext';
import { useDemo } from '../../context/DemoContext';
import './Details.css';

export default function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [similarItems, setSimilarItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { 
    addViewedItem, 
    advanceStage, 
    detectIntent, 
    comparisonItems, 
    toggleComparisonItem,
    isItemInComparison,
    setSelectedItem,
    sessionGuideVisible,
    currentIntent,
    intentConfidence
  } = useSession();

  const { demoMode, overrides } = useDemo();

  useEffect(() => {
    const fetchItemData = async () => {
      try {
        setLoading(true);
        const fetchedItem = await getContentById(id);
        setItem(fetchedItem);
        addViewedItem(fetchedItem);
        advanceStage('viewing');

        if (fetchedItem.subcategory) {
          detectIntent(fetchedItem.subcategory);
        } else if (fetchedItem.category) {
          detectIntent(fetchedItem.category);
        }

        // Fetch similar items in the same category
        const allItems = await getContent({ category: fetchedItem.category });
        const filtered = allItems.filter((c) => c.id !== fetchedItem.id).slice(0, 3);
        setSimilarItems(filtered);
      } catch (err) {
        console.error('Error fetching details:', err);
        setError('Failed to load item details.');
      } finally {
        setLoading(false);
      }
    };

    fetchItemData();
  }, [id, addViewedItem, advanceStage, detectIntent]);

  const handleSelectForReview = () => {
    if (item) {
      setSelectedItem(item);
      navigate('/review');
    }
  };

  const handleNavigateToCompare = () => {
    if (item && !isItemInComparison(item.id)) {
      toggleComparisonItem(item);
    }
    navigate('/compare');
  };

  const displayConfidence = (demoMode && overrides?.intentConfidence !== undefined)
    ? overrides.intentConfidence
    : intentConfidence;

  if (loading) {
    return (
      <div className="details-page">
        <Navbar />
        <div className="container" style={{ paddingTop: 'var(--navbar-height)' }}>
          <div className="details-skeleton glass-card">
            <div className="skeleton-line title"></div>
            <div className="skeleton-line meta"></div>
            <div className="skeleton-grid">
              <div className="skeleton-box"></div>
              <div className="skeleton-box"></div>
              <div className="skeleton-box"></div>
              <div className="skeleton-box"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="details-page">
        <Navbar />
        <div className="container" style={{ paddingTop: 'var(--navbar-height)' }}>
          <div className="error-state glass-card">
            <h2>{error || 'Content not found.'}</h2>
            <Link to="/discover" className="btn btn--primary" style={{ marginTop: '16px', display: 'inline-block' }}>
              Back to Discover
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isCompared = isItemInComparison(item.id);
  const winProb = item.winProbability || { home: 48, draw: 26, away: 26, homeLabel: 'Home', awayLabel: 'Away' };

  return (
    <div className="details-page">
      <Navbar />
      <div className="container" style={{ paddingTop: 'var(--navbar-height)' }}>
        
        {/* Breadcrumb Navigation */}
        <div className="breadcrumb animate-fade-in">
          <Link to="/" className="breadcrumb-link">Home</Link>
          <span className="breadcrumb-separator">/</span>
          <Link to="/discover" className="breadcrumb-link">Discover</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{item.title}</span>
        </div>

        {/* Top Status & Protection Bar */}
        <div className="details-top-bar glass-card animate-fade-in-up">
          <div className="details-top-left">
            <SafetyIndicator compact={false} />
          </div>
          <div className="details-top-right">
            <span className="intent-badge">
              🎯 Intent: {currentIntent || 'Football Exploration'} ({displayConfidence}% fit)
            </span>
          </div>
        </div>

        {/* Hero Section Banner */}
        <header className="details-hero glass-card animate-fade-in-up">
          <div className="details-hero__content">
            <div className="details-hero__header">
              <span className="details-hero__emoji" role="img" aria-label="Icon">
                {item.emoji || '🏟️'}
              </span>
              <div className="details-hero__titles">
                <div className="details-hero__pills">
                  <span className="league-pill">{item.league || item.category?.toUpperCase()}</span>
                  {item.popularity && (
                    <span className="popularity-pill">🔥 {item.popularity}</span>
                  )}
                  <span className="rating-pill">⭐ {item.rating || '4.8'}</span>
                </div>
                <h1 className="details-hero__title">{item.title}</h1>
                <p className="details-hero__meta">
                  📅 {item.dateTime || 'Upcoming Fixture'} &nbsp;•&nbsp; 📍 {item.venue || 'Premier Arena'} &nbsp;•&nbsp; 📺 {item.broadcaster || 'Live Stream HD'}
                </p>
              </div>
            </div>

            <div className="details-hero__actions">
              <button
                className={`btn-compare-toggle ${isCompared ? 'btn-compare-toggle--active' : ''}`}
                onClick={() => toggleComparisonItem(item)}
              >
                {isCompared ? '✓ Added to Comparison' : '+ Add to Compare'}
              </button>
              <button
                className="btn-review-direct"
                onClick={handleSelectForReview}
              >
                Select for Review →
              </button>
            </div>
          </div>
        </header>

        {/* 4-Box Key Stats Dashboard */}
        <section className="stats-dashboard stagger-children">
          {(item.keyStats || [
            { label: 'Event Coverage', value: item.stats?.events || '380+ matches' },
            { label: 'Form Index', value: item.formRating || '8.9 / 10' },
            { label: 'Intent Fit Score', value: item.sessionFit || '94%' },
            { label: 'Responsible Play Check', value: item.safetyRating || 'Verified Low Risk' },
          ]).map((stat, idx) => (
            <div key={idx} className="stat-box glass-card">
              <span className="stat-title">{stat.label}</span>
              <span className="stat-number">{stat.value}</span>
            </div>
          ))}
        </section>

        {/* Main Details Grid: Left Info Panel vs Right Next Useful Step */}
        <div className="details-layout-grid">
          
          {/* Left Column: Context, Win Probability & Transparency */}
          <div className="main-info-panel glass-card animate-fade-in-up">
            <h2 className="section-heading">Match Context & Overview</h2>
            <p className="description-text">{item.description}</p>
            
            {/* Win Probability Bar */}
            <div className="win-prob-section">
              <div className="prob-header">
                <span className="prob-title">Win Probability Analytics</span>
                <span className="prob-values">
                  {winProb.homeLabel || 'Home'} {winProb.home}% &nbsp;|&nbsp; 
                  {winProb.draw > 0 ? `Draw ${winProb.draw}% | ` : ''} 
                  {winProb.awayLabel || 'Away'} {winProb.away}%
                </span>
              </div>
              <div className="prob-bar-track">
                <div className="prob-fill home" style={{ width: `${winProb.home}%` }} title={`${winProb.homeLabel || 'Home'}: ${winProb.home}%`}></div>
                {winProb.draw > 0 && (
                  <div className="prob-fill draw" style={{ width: `${winProb.draw}%` }} title={`Draw: ${winProb.draw}%`}></div>
                )}
                <div className="prob-fill away" style={{ width: `${winProb.away}%` }} title={`${winProb.awayLabel || 'Away'}: ${winProb.away}%`}></div>
              </div>
              <div className="prob-legend">
                <span className="legend-item"><span className="legend-dot home"></span> {winProb.homeLabel || 'Home'} ({winProb.home}%)</span>
                {winProb.draw > 0 && (
                  <span className="legend-item"><span className="legend-dot draw"></span> Draw ({winProb.draw}%)</span>
                )}
                <span className="legend-item"><span className="legend-dot away"></span> {winProb.awayLabel || 'Away'} ({winProb.away}%)</span>
              </div>
            </div>

            {/* Features and Tags */}
            <div className="features-section">
              <h3 className="sub-heading">Features & Highlights</h3>
              <p className="features-text">{item.stats?.features || 'Live statistics, multi-cam, xG tracking, instant replays'}</p>
              <div className="tags-row">
                {(item.tags || ['Live', 'Popular', 'Featured']).map((tag) => (
                  <span key={tag} className="feature-tag">#{tag}</span>
                ))}
              </div>
            </div>

            {/* Session Transparency Note */}
            <div className="transparency-callout">
              <span className="callout-icon">🛡️</span>
              <div className="callout-text">
                <strong>Zero-Pressure Guarantee</strong>
                <p>IntentFlow recommendations are optional guidance. No countdowns, no fake scarcity, no automatic deductions. You remain in control.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Next Useful Step Component */}
          <aside className="next-step-panel glass-card animate-fade-in-up">
            <div className="next-step-badge">💡 NEXT USEFUL STEP</div>
            <h3 className="next-step-title">Unsure? Compare key stats first</h3>
            <p className="next-step-desc">
              You’ve explored high-impact fixtures today. Compare this match side-by-side with similar upcoming fixtures to make a confident decision.
            </p>

            <div className="similar-items-list">
              <h4 className="similar-header">Similar Fixtures for this session:</h4>
              {similarItems.map((sim) => {
                const simCompared = isItemInComparison(sim.id);
                return (
                  <div key={sim.id} className="similar-item-card">
                    <div className="similar-item-info">
                      <span className="similar-item-emoji">{sim.emoji || '⚽'}</span>
                      <div>
                        <strong className="similar-item-title">{sim.title}</strong>
                        <span className="similar-item-sub">{sim.league || sim.category} • ⭐ {sim.rating}</span>
                      </div>
                    </div>
                    <button 
                      className={`btn-sm-compare ${simCompared ? 'btn-sm-compare--active' : ''}`}
                      onClick={() => toggleComparisonItem(sim)}
                    >
                      {simCompared ? '✓ Added' : '+ Add'}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="next-step-cta-group">
              <button 
                className="btn-next-step-primary"
                onClick={handleNavigateToCompare}
              >
                {comparisonItems.length >= 2
                  ? `Launch Side-by-Side Comparison (${comparisonItems.length} items) →`
                  : `Compare with Another Option (${comparisonItems.length}/2) →`}
              </button>

              <button 
                className="btn-next-step-secondary"
                onClick={handleSelectForReview}
              >
                Proceed Directly to Review →
              </button>
            </div>
          </aside>
        </div>
      </div>

      {sessionGuideVisible && <SessionGuide />}
    </div>
  );
}