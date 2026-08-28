import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSession } from '../../context/SessionContext';
import { contentItems } from '../../data/mockData';
import Navbar from '../../components/Navbar/Navbar';
import SafetyIndicator from '../../components/SafetyIndicator/SafetyIndicator';
import './Completion.css';

const Completion = () => {
  const navigate = useNavigate();
  const { selectedItem, advanceStage } = useSession();

  useEffect(() => {
    advanceStage('completed');
  }, [advanceStage]);

  const item = selectedItem || contentItems[0];

  return (
    <div className="completion-page">
      <Navbar />
      <div className="completion-page__content container animate-fade-in-up">
        
        {/* Calm Celebration Header */}
        <div className="completion-page__celebration">
          <div className="checkmark-container">
            <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
              <circle className="checkmark__circle" cx="26" cy="26" r="25" fill="none" />
              <path className="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
            </svg>
          </div>
          <div className="completion-badge">SESSION GOAL REACHED</div>
          <h1 className="completion-page__title">All Done, Confidently.</h1>
          <p className="completion-page__subtitle">
            You successfully completed what you came here to do with less friction and zero pressure.
          </p>
        </div>

        {/* Selected Item Summary Card */}
        {item && (
          <div className="completion-page__summary glass-card animate-fade-in-up">
            <div className="summary-emoji">{item.emoji || '🏆'}</div>
            <div className="summary-info">
              <div className="summary-tag-row">
                <span className="summary-tag">{item.league || item.category?.toUpperCase()}</span>
                <span className="summary-confirmed-badge">✓ Confirmed</span>
              </div>
              <h3 className="summary-title">{item.title}</h3>
              <p className="summary-desc">{item.description}</p>
            </div>
          </div>
        )}

        {/* What Happens Next Card */}
        <div className="completion-page__next glass-card animate-fade-in-up">
          <h3 className="next-title">📊 Session Analytics Ready</h3>
          <p className="next-desc">
            Your session metrics have been calculated. See your Session Quality Score, Time to First Action, and visual journey progression.
          </p>
        </div>

        {/* Actions */}
        <div className="completion-page__actions">
          <button 
            className="btn-primary-completion" 
            onClick={() => navigate('/session-quality')}
          >
            View Session Quality Score (87/100) →
          </button>
          <button 
            className="btn-secondary-completion" 
            onClick={() => navigate('/')}
          >
            Back to Home
          </button>
        </div>
        
        {/* Safety Indicator Banner */}
        <div className="completion-page__safety">
          <SafetyIndicator compact={false} />
        </div>

      </div>
    </div>
  );
};

export default Completion;
