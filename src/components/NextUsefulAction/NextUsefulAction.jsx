import React from 'react';
import './NextUsefulAction.css';

const NextUsefulAction = ({ actions = [] }) => {
  if (!actions.length) return null;

  return (
    <div className="next-action glass-card">
      <h3 className="next-action__title">💡 Next Useful Step</h3>
      <p className="next-action__desc">Here are some options you might find helpful right now.</p>
      
      <div className="next-action__list">
        {actions.map((act) => (
          <button 
            key={act.id} 
            className="next-action__btn" 
            onClick={act.action}
          >
            <span className="next-action__icon">{act.icon}</span>
            <div className="next-action__text">
              <span className="next-action__label">{act.label}</span>
              <span className="next-action__subtext">{act.description}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default NextUsefulAction;
