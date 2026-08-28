import React from 'react';
import './ErrorState.css';

const ErrorState = ({ message, onRetry }) => {
  return (
    <div className="error-state">
      <div className="error-state__icon" role="img" aria-label="Error">❌</div>
      <h3 className="error-state__title">Something went wrong</h3>
      <p className="error-state__message">{message || 'We encountered an unexpected error.'}</p>
      {onRetry && (
        <button className="error-state__retry-btn" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorState;
