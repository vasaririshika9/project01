import React, { useEffect, useState } from 'react';
import './SessionScore.css';

const SessionScore = ({ score = 0, size = 'lg' }) => {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    setAnimatedScore(score);
  }, [score]);

  const sizePx = size === 'lg' ? 200 : 120;
  const strokeWidth = sizePx * 0.12;
  const radius = (sizePx - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  let colorClass = 'score--excellent';
  if (score < 40) colorClass = 'score--poor';
  else if (score < 60) colorClass = 'score--fair';
  else if (score < 80) colorClass = 'score--good';

  return (
    <div className={`session-score session-score--${size} ${colorClass}`}>
      <div className="session-score__svg-wrapper" style={{ width: sizePx, height: sizePx }}>
        <svg width={sizePx} height={sizePx} viewBox={`0 0 ${sizePx} ${sizePx}`}>
          <circle
            className="session-score__bg"
            cx={sizePx / 2}
            cy={sizePx / 2}
            r={radius}
            strokeWidth={strokeWidth}
          />
          <circle
            className="session-score__progress"
            cx={sizePx / 2}
            cy={sizePx / 2}
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform={`rotate(-90 ${sizePx / 2} ${sizePx / 2})`}
          />
        </svg>
        <div className="session-score__content">
          <span className="session-score__value">{Math.round(animatedScore)}</span>
          <span className="session-score__max">/100</span>
        </div>
      </div>
      <div className="session-score__label">Session Quality</div>
    </div>
  );
};

export default SessionScore;
