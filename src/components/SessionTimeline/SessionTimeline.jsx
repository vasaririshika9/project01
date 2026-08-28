import React from 'react';
import './SessionTimeline.css';

const SessionTimeline = ({ steps = [] }) => {
  if (!steps.length) return null;

  return (
    <div className="session-timeline">
      {steps.map((step, index) => (
        <div key={step.id} className={`timeline-step timeline-step--${step.status}`}>
          <div className="timeline-step__marker">
            <span className="timeline-step__icon">{step.icon}</span>
          </div>
          {index < steps.length - 1 && <div className="timeline-step__connector" />}
          <div className="timeline-step__content">
            <span className="timeline-step__label">{step.label}</span>
            {step.timestamp && <span className="timeline-step__time">{step.timestamp}</span>}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SessionTimeline;
