import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import IntentMeter from '../IntentMeter/IntentMeter';
import { useSession } from '../../context/SessionContext';
import { useDemo } from '../../context/DemoContext';
import { intentMessages } from '../../data/mockData';
import './SessionGuide.css';

const SessionGuide = () => {
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();
  const { 
    currentIntent, 
    detectedCategory, 
    intentConfidence, 
    sessionGuideVisible, 
    dismissGuide 
  } = useSession();
  
  const { demoMode, overrides } = useDemo();

  if (!sessionGuideVisible) return null;

  const displayConfidence = (demoMode && overrides?.intentConfidence !== undefined && overrides?.intentConfidence !== null)
    ? overrides.intentConfidence
    : intentConfidence;

  const intentKey = (overrides?.detectedIntent || detectedCategory || 'football').toLowerCase();
  const intentInfo = intentMessages[intentKey] || intentMessages.default;
  const messageText = intentInfo.message;

  return (
    <aside 
      className="session-guide glass-card animate-slide-in-up"
      role="complementary"
      aria-label="Intelligent Session Guide"
    >
      <div className="session-guide__header">
        <div className="session-guide__title-group">
          <span className="session-guide__brain-icon">🧠</span>
          <div>
            <h3 className="session-guide__title">Session Guide</h3>
            <span className="session-guide__intent-label">
              {currentIntent || intentInfo.intent}
            </span>
          </div>
        </div>
        <button 
          className="session-guide__close" 
          onClick={dismissGuide} 
          aria-label="Close session guide"
          title="Dismiss guide"
        >
          ✕
        </button>
      </div>
      
      <div className="session-guide__content">
        <p className="session-guide__message">{messageText}</p>
        
        <div className="session-guide__meter-box">
          <IntentMeter confidence={displayConfidence} size="sm" />
          <div className="session-guide__meter-text">
            <span className="meter-label">Intent Confidence</span>
            <span className="meter-status">
              {displayConfidence >= 80 ? 'High Signal' : displayConfidence >= 50 ? 'Moderate Signal' : 'Learning'}
            </span>
          </div>
        </div>
        
        <div className="session-guide__explanation-section">
          <button 
            className="session-guide__explanation-toggle"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
          >
            <span>Why am I seeing this?</span>
            <span className="toggle-chevron">{expanded ? '▲' : '▼'}</span>
          </button>
          
          {expanded && (
            <div className="session-guide__explanation animate-fade-in">
              <p className="explanation-intro">
                {intentInfo.explanation}
              </p>
              <ul className="explanation-points">
                <li>
                  <strong>🔍 In-Session Only:</strong> Recommendations are derived strictly from active signals during this session.
                </li>
                <li>
                  <strong>🛡️ Zero Pressure:</strong> Suggestions are voluntary with no artificial timers or countdowns.
                </li>
                <li>
                  <strong>⚙️ Safety Priority:</strong> Responsible-play controls and limits always override personalization.
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
      
      <div className="session-guide__actions">
        <button 
          className="btn-guide-dismiss" 
          onClick={dismissGuide}
        >
          Dismiss
        </button>
        <button 
          className="btn-guide-action" 
          onClick={() => {
            dismissGuide();
            navigate('/compare');
          }}
        >
          Compare Options →
        </button>
      </div>
    </aside>
  );
};

export default SessionGuide;
