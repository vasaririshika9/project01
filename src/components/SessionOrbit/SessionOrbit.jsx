import React from 'react';
import './SessionOrbit.css';

const SessionOrbit = ({ currentStage = 'intent' }) => {
  const stages = ['intent', 'discover', 'guide', 'action'];
  const currentIndex = stages.indexOf(currentStage);

  const getStageClass = (index) => {
    if (index < currentIndex) return 'orbit-node--completed';
    if (index === currentIndex) return 'orbit-node--active';
    return 'orbit-node--pending';
  };

  return (
    <div className="session-orbit">
      <div className="session-orbit__track"></div>
      
      <div className={`session-orbit__node session-orbit__node--top ${getStageClass(0)}`}>
        <span className="orbit-node-label">Intent</span>
      </div>
      
      <div className={`session-orbit__node session-orbit__node--right ${getStageClass(1)}`}>
        <span className="orbit-node-label">Discover</span>
      </div>
      
      <div className={`session-orbit__node session-orbit__node--bottom ${getStageClass(2)}`}>
        <span className="orbit-node-label">Guide</span>
      </div>
      
      <div className={`session-orbit__node session-orbit__node--left ${getStageClass(3)}`}>
        <span className="orbit-node-label">Action</span>
      </div>

      <div className="session-orbit__satellite"></div>
      
      <div className="session-orbit__center">
        IntentFlow
      </div>
    </div>
  );
};

export default SessionOrbit;
