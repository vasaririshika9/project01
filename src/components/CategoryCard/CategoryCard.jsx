import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CategoryCard.css';

const CategoryCard = ({ category }) => {
  const navigate = useNavigate();

  if (!category) return null;

  return (
    <div 
      className="category-card glass-card"
      style={{ '--category-color': category.color }}
      onClick={() => navigate(`/explore/${category.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          navigate(`/explore/${category.id}`);
        }
      }}
    >
      <div className="category-card__content">
        <div className="category-card__header">
          <span className="category-card__icon" role="img" aria-label={category.name}>
            {category.icon}
          </span>
          <span className="category-card__count">{category.count} items</span>
        </div>
        <h3 className="category-card__title">{category.name}</h3>
        <p className="category-card__description">{category.description}</p>
      </div>
    </div>
  );
};

export default CategoryCard;
