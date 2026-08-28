import React from 'react';
import './MetricCard.css';

const MetricCard = ({ icon, label, value, subtitle, trend }) => {
  return (
    <div className="metric-card glass-card">
      <div className="metric-card__header">
        <span className="metric-card__icon">{icon}</span>
        <span className="metric-card__label">{label}</span>
      </div>
      <div className="metric-card__body">
        <div className="metric-card__value">{value}</div>
        {trend && (
          <div className={`metric-card__trend ${trend === 'up' ? 'trend-up' : 'trend-down'}`}>
            {trend === 'up' ? '▲' : '▼'}
          </div>
        )}
      </div>
      {subtitle && <div className="metric-card__subtitle">{subtitle}</div>}
    </div>
  );
};

export default MetricCard;
