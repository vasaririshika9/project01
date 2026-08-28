import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ContentCard.css';

const ContentCard = ({ item, onCompare, showCompareBtn, isCompared }) => {
  const navigate = useNavigate();

  if (!item) return null;

  const handleCardClick = () => {
    navigate(`/details/${item.id}`);
  };

  const handleCompareClick = (e) => {
    e.stopPropagation();
    if (onCompare) {
      onCompare(e);
    }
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
      className={`content-card glass-card ${isCompared ? 'content-card--compared' : ''}`}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleCardClick();
        }
      }}
    >
      <div className="content-card__hero">
        <div className="content-card__emoji-wrapper">
          <span className="content-card__emoji" role="img" aria-label={item.title}>
            {item.emoji || '🏟️'}
          </span>
        </div>
        {item.featured && <span className="content-card__featured-badge">Featured</span>}
      </div>

      <div className="content-card__body">
        <div className="content-card__header">
          <h3 className="content-card__title">{item.title}</h3>
          {item.popularity && (
            <span className={`content-card__popularity ${getPopularityColorClass(item.popularity)}`}>
              {item.popularity}
            </span>
          )}
        </div>
        
        <p className="content-card__description">{item.description}</p>
        
        <div className="content-card__meta">
          <div className="content-card__rating">
            <span className="content-card__star">⭐</span>
            <span>{item.rating || '4.8'}</span>
          </div>
          
          <div className="content-card__tags">
            {item.tags?.slice(0, 2).map((tag, index) => (
              <span key={index} className="content-card__tag">#{tag}</span>
            ))}
            {item.tags?.length > 2 && <span className="content-card__tag">+{item.tags.length - 2}</span>}
          </div>
        </div>
      </div>

      {showCompareBtn && (
        <div className="content-card__footer">
          <button 
            className={`content-card__compare-btn ${isCompared ? 'content-card__compare-btn--active' : ''}`}
            onClick={handleCompareClick}
            aria-label={`Compare ${item.title}`}
          >
            {isCompared ? '✓ In Compare' : '+ Compare'}
          </button>
        </div>
      )}
    </div>
  );
};

export default ContentCard;
