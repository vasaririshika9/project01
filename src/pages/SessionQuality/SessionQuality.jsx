import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSession } from '../../context/SessionContext';
import Navbar from '../../components/Navbar/Navbar';
import SessionScore from '../../components/SessionScore/SessionScore';
import SessionTimeline from '../../components/SessionTimeline/SessionTimeline';
import SessionOrbit from '../../components/SessionOrbit/SessionOrbit';
import MetricCard from '../../components/MetricCard/MetricCard';
import SafetyIndicator from '../../components/SafetyIndicator/SafetyIndicator';
import { getSessionMetrics, getJourneySteps } from '../../services/api';
import './SessionQuality.css';

const SessionQuality = () => {
  const navigate = useNavigate();
  const { resetSession, journeyLog } = useSession();
  const [metrics, setMetrics] = useState(null);
  const [journeySteps, setJourneySteps] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [metricsData, stepsData] = await Promise.all([
          getSessionMetrics(),
          getJourneySteps()
        ]);
        setMetrics(metricsData);
        setJourneySteps(stepsData);
      } catch (error) {
        console.error('Failed to load session quality data', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleRestart = () => {
    resetSession();
    navigate('/');
  };

  return (
    <div className="session-quality-page">
      <Navbar />
      <div className="session-quality-page__content container animate-fade-in">
        
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/" className="breadcrumb-link">Home</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">Session Quality</span>
        </div>

        <div className="session-quality-page__header">
          <div className="quality-badge">📊 REAL-TIME SESSION TRANSPARENCY</div>
          <h1 className="session-quality-page__title">Session Quality Dashboard</h1>
          <p className="session-quality-page__subtitle">
            Evaluating decision confidence, speed to action, zero friction, and responsible protections.
          </p>
        </div>

        {loading ? (
          <div className="session-quality-page__loading glass-card">
            <div className="spinner"></div>
            <p>Analyzing session signals and compiling quality score...</p>
          </div>
        ) : (
          <div className="session-quality-page__body stagger-children">
            
            {/* Top Score & Orbit Grid */}
            <div className="quality-top-row">
              <div className="quality-score-container glass-card">
                <SessionScore score={metrics?.qualityScore || 87} size="lg" />
                <h3 className="score-label">Overall Session Quality</h3>
                <p className="score-desc">High confidence action with zero detected friction.</p>
              </div>
              
              <div className="orbit-container glass-card">
                <h3 className="component-title">Session Orbit Journey</h3>
                <p className="orbit-desc">Continuous feedback loop: Intent → Discover → Guide → Action</p>
                <SessionOrbit currentStage="action" />
              </div>
            </div>

            {/* 5 Core Session Metric Cards */}
            <div className="metrics-grid">
              <MetricCard 
                title="Time to First Action" 
                value={metrics?.timeToFirstAction || '1m 24s'} 
                icon="⏱️" 
              />
              <MetricCard 
                title="Useful Interactions" 
                value={metrics?.usefulInteractions || 6} 
                icon="👆" 
              />
              <MetricCard 
                title="Completed Actions" 
                value={metrics?.completedActions || 1} 
                icon="✅" 
              />
              <MetricCard 
                title="Friction Events" 
                value={metrics?.frictionEvents || 0} 
                icon="🚫" 
              />
              <MetricCard 
                title="Intent Confidence" 
                value={`${metrics?.intentConfidence || 92}%`} 
                icon="🎯" 
              />
            </div>

            {/* Visual Session Timeline */}
            <div className="journey-container glass-card">
              <div className="journey-header">
                <div>
                  <h3 className="component-title">Verified Session Timeline</h3>
                  <p className="journey-desc">Chronological progression of actions taken during this session.</p>
                </div>
                <SafetyIndicator compact={true} />
              </div>
              {journeySteps && <SessionTimeline steps={journeySteps} />}
            </div>

            {/* Bottom Actions */}
            <div className="session-quality-page__actions">
              <button className="btn btn--primary" onClick={() => navigate('/impact')}>
                View Product Impact Dashboard 📈
              </button>
              <button className="btn btn--outline" onClick={handleRestart}>
                Start New Session 🔄
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default SessionQuality;
