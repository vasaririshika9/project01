import React from 'react';
import { useNavigate } from 'react-router-dom';
import './RecommendationCard.css';

const RecommendationCard = ({ item, reason }) => {
  const navigate = useNavigate();

  if (!item) return null;

  const handleCardClick = () => {
    navigate(`/details/${item.id}`);
  };

  const getPopularityColorClass = (popularity) => {
    switch (popularity?.toLowerCase()) {
      case 'trending': return 'badge--trending';
      case 'most popular': return 'badge--most-popular';
      case 'popular': return 'badge--popular';
      case 'new': return 'badge--new';
      default: return 'badge--default';
    }
  };

  return (
    <div 
      className="recommendation-card glass-card"
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleCardClick();
        }
      }}
    >
      {reason && (
        <div className="recommendation-card__reason">
          <span className="recommendation-card__reason-icon">💡</span>
          <span className="recommendation-card__reason-text">{reason}</span>
        </div>
      )}
      
      <div className="recommendation-card__content">
        <div className="recommendation-card__hero">
          <div className="recommendation-card__emoji-wrapper">
            <span className="recommendation-card__emoji" role="img" aria-label={item.title}>
              {item.emoji || '📦'}
            </span>
          </div>
        </div>

        <div className="recommendation-card__body">
          <div className="recommendation-card__header">
            <h3 className="recommendation-card__title">{item.title}</h3>
            {item.popularity && (
              <span className={`recommendation-card__popularity ${getPopularityColorClass(item.popularity)}`}>
                {item.popularity}
              </span>
            )}
          </div>
          
          <p className="recommendation-card__description">{item.description}</p>
          
          <div className="recommendation-card__meta">
            <div className="recommendation-card__rating">
              <span className="recommendation-card__star">⭐</span>
              <span>{item.rating || 'N/A'}</span>
            </div>
            
            <div className="recommendation-card__tags">
              {item.tags?.slice(0, 2).map((tag, index) => (
                <span key={index} className="recommendation-card__tag">{tag}</span>
              ))}
              {item.tags?.length > 2 && <span className="recommendation-card__tag">+{item.tags.length - 2}</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecommendationCard;
