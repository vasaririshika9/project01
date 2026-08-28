import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import SessionGuide from '../../components/SessionGuide/SessionGuide';
import { useSession } from '../../context/SessionContext';
import { contentItems } from '../../data/mockData';
import './Compare.css';

const METRIC_ROWS = [
  { key: 'league', label: 'Competition & League' },
  { key: 'rating', label: 'Community Rating', format: (val) => `⭐ ${val || '4.8'}` },
  { key: 'popularity', label: 'Session Popularity', format: (val) => val || 'Popular' },
  { key: 'coverage', label: 'Event Coverage', getVal: (item) => item.stats?.events || item.stats?.coverage || 'Full Season' },
  { key: 'winProb', label: 'Win Probability', getVal: (item) => {
    if (!item.winProbability) return 'Balanced';
    const wp = item.winProbability;
    return `${wp.homeLabel || 'Home'} ${wp.home}% | Draw ${wp.draw}% | ${wp.awayLabel || 'Away'} ${wp.away}%`;
  }},
  { key: 'intensity', label: 'Match Intensity / Format', getVal: (item) => item.intensityScore || item.stats?.features || 'High Stakes' },
  { key: 'fitScore', label: 'Intent Confidence Fit', getVal: (item) => item.sessionFit || `${item.rating > 4.7 ? '94%' : '88%'} Match` },
  { key: 'safety', label: 'Responsible Play Check', getVal: (item) => item.safetyRating || 'Verified Low Risk' },
];

export default function Compare() {
  const navigate = useNavigate();
  const [highlightDiffs, setHighlightDiffs] = useState(true);

  const { 
    comparisonItems, 
    removeComparisonItem, 
    setSelectedItem, 
    selectedItem,
    advanceStage,
    sessionGuideVisible 
  } = useSession();

  useEffect(() => {
    advanceStage('comparing');
  }, [advanceStage]);

  // Ensure at least 2 items are available for comparison
  const displayItems = (comparisonItems && comparisonItems.length >= 2)
    ? comparisonItems
    : (comparisonItems && comparisonItems.length === 1)
      ? [comparisonItems[0], contentItems.find(c => c.id !== comparisonItems[0].id) || contentItems[1]]
      : [contentItems[0], contentItems[1]];

  const handleSelectOption = (item) => {
    setSelectedItem(item);
    navigate('/review');
  };

  const handleReviewContinue = () => {
    const itemToReview = selectedItem || displayItems[0];
    setSelectedItem(itemToReview);
    navigate('/review');
  };

  const isRowDifferent = (metric) => {
    const values = displayItems.map((item) => {
      if (metric.getVal) return metric.getVal(item);
      return item[metric.key];
    });
    return new Set(values).size > 1;
  };

  return (
    <div className="compare-page">
      <Navbar />
      <div className="container" style={{ paddingTop: 'var(--navbar-height)' }}>
        
        {/* Breadcrumbs */}
        <div className="breadcrumb animate-fade-in">
          <Link to="/" className="breadcrumb-link">Home</Link>
          <span className="breadcrumb-separator">/</span>
          <Link to="/discover" className="breadcrumb-link">Discover</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">Side-by-Side Comparison</span>
        </div>

        {/* Top Controller Header */}
        <header className="compare-page__header glass-card animate-fade-in-up">
          <div className="compare-page__titles">
            <div className="compare-tag-pill">⚖️ ZERO-PRESSURE COMPARISON</div>
            <h1 className="compare-page__title">Side-by-Side Option Matrix</h1>
            <p className="compare-page__subtitle">
              Compare key specifications with transparent data. No countdowns, no pressure.
            </p>
          </div>

          <div className="compare-page__controls">
            <label className="diff-toggle-switch">
              <input
                type="checkbox"
                checked={highlightDiffs}
                onChange={(e) => setHighlightDiffs(e.target.checked)}
              />
              <span className="toggle-slider"></span>
              <span className="toggle-label">Highlight Differences</span>
            </label>
          </div>
        </header>

        {/* Comparison Matrix Table */}
        <div className="compare-matrix-wrapper glass-card animate-fade-in-up">
          <table className="compare-matrix">
            <thead>
              <tr>
                <th className="cell-metric-head">Specification</th>
                {displayItems.map((item) => (
                  <th key={item.id} className="cell-item-head">
                    <div className="item-head-card">
                      {displayItems.length > 2 && (
                        <button
                          className="btn-remove-item"
                          onClick={() => removeComparisonItem(item.id)}
                          title="Remove from comparison"
                          aria-label="Remove item"
                        >
                          ✕
                        </button>
                      )}
                      <span className="item-head-emoji">{item.emoji || '⚽'}</span>
                      <h3 className="item-head-title">{item.title}</h3>
                      <span className="item-head-league">{item.league || item.category}</span>
                      
                      <button
                        className="btn-select-head"
                        onClick={() => handleSelectOption(item)}
                      >
                        Select This Option →
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {METRIC_ROWS.map((metric) => {
                const hasDiff = isRowDifferent(metric);
                const rowClass = highlightDiffs && hasDiff ? 'row-highlight-diff' : '';

                return (
                  <tr key={metric.key} className={rowClass}>
                    <td className="cell-metric-label">
                      <div className="metric-label-content">
                        <span>{metric.label}</span>
                        {highlightDiffs && hasDiff && (
                          <span className="diff-tag">Diff</span>
                        )}
                      </div>
                    </td>
                    {displayItems.map((item) => {
                      let displayVal = metric.getVal ? metric.getVal(item) : item[metric.key];
                      if (metric.format) displayVal = metric.format(displayVal);

                      return (
                        <td key={`${metric.key}-${item.id}`} className="cell-metric-value">
                          {displayVal || 'Standard'}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr>
                <td className="cell-foot-label">Ready to proceed?</td>
                {displayItems.map((item) => (
                  <td key={`foot-${item.id}`} className="cell-foot-action">
                    <button
                      className="btn-matrix-choose"
                      onClick={() => handleSelectOption(item)}
                    >
                      Choose {item.title.split(':')[0]} →
                    </button>
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Review Before You Continue Prompt Bar */}
        <footer className="review-prompt-bar glass-card animate-fade-in-up">
          <div className="review-prompt-info">
            <div className="review-prompt-badge">📋 REVIEW BEFORE YOU CONTINUE</div>
            <h3 className="review-prompt-heading">Confident in your selection?</h3>
            <p className="review-prompt-desc">
              Take your time. Verify your selection aligns with your session goal before continuing.
            </p>
          </div>
          <div className="review-prompt-actions">
            <button className="btn-review-back" onClick={() => navigate('/discover')}>
              ← Keep Exploring
            </button>
            <button className="btn-review-continue" onClick={handleReviewContinue}>
              Review & Continue →
            </button>
          </div>
        </footer>

      </div>

      {sessionGuideVisible && <SessionGuide />}
    </div>
  );
}