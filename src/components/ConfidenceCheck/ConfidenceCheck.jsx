import React from 'react';
import './ConfidenceCheck.css';

const ConfidenceCheck = ({ item, onBack, onConfirm }) => {
  if (!item) return null;

  return (
    <div className="conf-check glass-card animate-fade-in-up">
      <div className="conf-check__badge">📋 REVIEW BEFORE YOU CONTINUE</div>
      <h2 className="conf-check__header">Verify Your Session Selection</h2>
      <p className="conf-check__sub">
        Take your time to review the details below. You can return to compare or explore other options at any time.
      </p>
      
      <div className="conf-check__summary">
        <span className="conf-check__emoji">{item.emoji || '🏟️'}</span>
        <div className="conf-check__details">
          <div className="conf-check__meta-tags">
            <span className="conf-tag-pill">{item.league || item.category?.toUpperCase()}</span>
            <span className="conf-tag-rating">⭐ {item.rating || '4.8'}</span>
            <span className="conf-tag-fit">Intent Match: 94%</span>
          </div>
          <h3 className="conf-check__title">{item.title}</h3>
          <p className="conf-check__desc">{item.description}</p>
        </div>
      </div>

      <div className="conf-check__grid">
        <div className="conf-check__section">
          <h4 className="conf-section-title">
            <span className="conf-icon">ℹ️</span> What happens next?
          </h4>
          <ul className="conf-list">
            <li>Your session choice will be recorded and customized for live tracking.</li>
            <li>You will proceed to the completion summary and your session quality analytics.</li>
            <li>No binding commitments — you are free to explore or change selections anytime.</li>
          </ul>
        </div>

        <div className="conf-check__section conf-check__section--safety">
          <h4 className="conf-section-title">
            <span className="conf-icon">🛡️</span> Responsible-Play Protections
          </h4>
          <ul className="conf-list">
            <li>Standard entertainment viewing protections are active for your profile.</li>
            <li>Zero artificial timers, zero fake scarcity, and zero automatic charges.</li>
            <li>Session transparency score will be generated upon completion.</li>
          </ul>
        </div>
      </div>

      <div className="conf-check__actions">
        <button 
          type="button" 
          className="conf-check__btn conf-check__btn--back" 
          onClick={onBack}
        >
          ← Go Back & Explore
        </button>
        <button 
          type="button" 
          className="conf-check__btn conf-check__btn--confirm" 
          onClick={onConfirm}
        >
          Confirm & Complete Selection →
        </button>
      </div>
    </div>
  );
};

export default ConfidenceCheck;
