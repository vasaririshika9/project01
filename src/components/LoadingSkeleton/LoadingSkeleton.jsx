import React from 'react';
import './LoadingSkeleton.css';

const LoadingSkeleton = ({ type = 'text' }) => {
  if (type === 'card') {
    return (
      <div className="skeleton skeleton--card">
        <div className="skeleton__hero shimmer"></div>
        <div className="skeleton__body">
          <div className="skeleton__title shimmer"></div>
          <div className="skeleton__line shimmer"></div>
          <div className="skeleton__line shimmer" style={{ width: '70%' }}></div>
          <div className="skeleton__meta">
            <div className="skeleton__badge shimmer"></div>
            <div className="skeleton__badge shimmer"></div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'metric') {
    return (
      <div className="skeleton skeleton--metric">
        <div className="skeleton__circle shimmer"></div>
        <div className="skeleton__line shimmer" style={{ width: '60%', margin: '16px auto 0' }}></div>
      </div>
    );
  }

  if (type === 'page') {
    return (
      <div className="skeleton skeleton--page">
        <div className="skeleton__navbar shimmer"></div>
        <div className="container">
          <div className="skeleton__title shimmer" style={{ width: '40%', height: '32px', margin: '32px 0' }}></div>
          <div className="skeleton__grid">
            <LoadingSkeleton type="card" />
            <LoadingSkeleton type="card" />
            <LoadingSkeleton type="card" />
            <LoadingSkeleton type="card" />
          </div>
        </div>
      </div>
    );
  }

  // Default text skeleton
  return (
    <div className="skeleton skeleton--text">
      <div className="skeleton__line shimmer"></div>
      <div className="skeleton__line shimmer" style={{ width: '90%' }}></div>
      <div className="skeleton__line shimmer" style={{ width: '75%' }}></div>
    </div>
  );
};

export default LoadingSkeleton;
