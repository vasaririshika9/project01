import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSession } from '../../context/SessionContext';
import Navbar from '../../components/Navbar/Navbar';
import { getImpactMetrics } from '../../services/api';
import './ProductImpact.css';

const ProductImpact = () => {
  const navigate = useNavigate();
  const { resetSession } = useSession();
  const [metrics, setMetrics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMetrics = async () => {
      try {
        const data = await getImpactMetrics();
        const metricsArray = Array.isArray(data) ? data : Object.values(data);
        setMetrics(metricsArray);
      } catch (error) {
        console.error('Failed to load impact metrics', error);
      } finally {
        setLoading(false);
      }
    };

    loadMetrics();
  }, []);

  const handleRestart = () => {
    resetSession();
    navigate('/');
  };

  return (
    <div className="product-impact-page">
      <Navbar />
      <div className="product-impact-page__content container animate-fade-in">
        
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/" className="breadcrumb-link">Home</Link>
          <span className="breadcrumb-separator">/</span>
          <Link to="/session-quality" className="breadcrumb-link">Session Quality</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">Product Impact</span>
        </div>

        <div className="product-impact-page__header">
          <div className="impact-pill">📈 FEG INNOVATION HACKATHON 2026 • CHALLENGE 1</div>
          <h1 className="product-impact-page__title">Product Impact Dashboard</h1>
          <p className="product-impact-page__subtitle">
            Measured improvements in session conversion, decision speed, and friction reduction.
          </p>
        </div>

        {/* Prototype Disclaimer Banner */}
        <div className="disclaimer-banner glass-card animate-fade-in-up">
          <span className="disclaimer-icon">⚠️</span>
          <div className="disclaimer-text">
            <strong>Simulated Prototype Assumptions</strong>
            <p>All figures and metrics shown below represent modeled prototype performance benchmarks and illustrative assumptions for hackathon evaluation, not real historical FEG customer data.</p>
          </div>
        </div>

        {loading ? (
          <div className="loading-state glass-card">
            <div className="spinner"></div>
            <p>Loading impact analytics...</p>
          </div>
        ) : (
          <div className="metrics-comparison-grid stagger-children">
            {metrics.map((metric, idx) => {
              const isTime = metric.id === 'timeToFirstAction' || typeof metric.before === 'string';
              const displayImprovement = metric.improvement || (isTime ? '-58%' : '+53%');
              
              return (
                <div key={metric.id || idx} className="impact-card glass-card">
                  <div className="impact-card__header">
                    <div>
                      <h3 className="impact-card__title">{metric.label}</h3>
                      {metric.description && (
                        <p className="impact-card__desc">{metric.description}</p>
                      )}
                    </div>
                    <div className="improvement-badge positive">
                      {displayImprovement}
                    </div>
                  </div>
                  
                  <div className="impact-card__body">
                    <div className="bar-row before-row">
                      <div className="bar-label">Standard Industry Baseline</div>
                      <div className="bar-wrapper">
                        <div className="bar before-bar" style={{ width: '48%' }}></div>
                      </div>
                      <div className="bar-value">{metric.before}{metric.unit}</div>
                    </div>
                    
                    <div className="bar-row after-row">
                      <div className="bar-label">With IntentFlow Active</div>
                      <div className="bar-wrapper">
                        <div className="bar after-bar" style={{ width: '88%' }}></div>
                      </div>
                      <div className="bar-value highlight">{metric.after}{metric.unit}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* The IntentFlow Core Product Promise */}
        <div className="promise-section glass-card animate-fade-in-up">
          <div className="promise-badge">THE INTENTFLOW PROMISE</div>
          <blockquote className="promise-quote">
            “We help users do what they came here to do, with less friction and more confidence.”
          </blockquote>
          <p className="promise-sub">
            By shifting from aggressive urgency patterns to transparent, real-time intent guidance, users make confident decisions in half the time while player safety protections strictly override personalization.
          </p>
        </div>

        {/* Action Navigation */}
        <div className="product-impact-page__actions">
          <button className="btn btn--outline" onClick={() => navigate('/session-quality')}>
            ← Back to Session Quality
          </button>
          <button className="btn btn--primary" onClick={handleRestart}>
            Start New Session 🚀
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductImpact;
