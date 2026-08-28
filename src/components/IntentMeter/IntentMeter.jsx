import React, { useEffect, useState } from 'react';
import './IntentMeter.css';

const IntentMeter = ({ confidence = 0, size = 'md' }) => {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    setAnimatedValue(confidence);
  }, [confidence]);

  const sizes = { sm: 60, md: 100, lg: 140 };
  const sizePx = sizes[size] || sizes.md;
  const strokeWidth = sizePx * 0.1;
  const radius = (sizePx - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (animatedValue / 100) * circumference;

  let colorClass = 'intent-meter--high';
  if (confidence < 50) colorClass = 'intent-meter--low';
  else if (confidence < 80) colorClass = 'intent-meter--medium';

  return (
    <div className={`intent-meter intent-meter--${size} ${colorClass}`}>
      <div className="intent-meter__svg-wrapper" style={{ width: sizePx, height: sizePx }}>
        <svg width={sizePx} height={sizePx} viewBox={`0 0 ${sizePx} ${sizePx}`}>
          <circle
            className="intent-meter__bg"
            cx={sizePx / 2}
            cy={sizePx / 2}
            r={radius}
            strokeWidth={strokeWidth}
          />
          <circle
            className="intent-meter__progress"
            cx={sizePx / 2}
            cy={sizePx / 2}
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform={`rotate(-90 ${sizePx / 2} ${sizePx / 2})`}
          />
        </svg>
        <div className="intent-meter__content">
          <span className="intent-meter__value">{Math.round(animatedValue)}%</span>
        </div>
      </div>
      <div className="intent-meter__label">Intent Confidence</div>
    </div>
  );
};

export default IntentMeter;
