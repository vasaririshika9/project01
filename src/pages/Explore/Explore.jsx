import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import ContentCard from '../../components/ContentCard/ContentCard';
import SessionGuide from '../../components/SessionGuide/SessionGuide';
import { getContent, getCategories } from '../../services/api';
import { useSession } from '../../context/SessionContext';
import './Explore.css';

const SPORTS_SUBCATEGORIES = ['All', 'Football', 'Basketball', 'Tennis'];

const Explore = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [categoryInfo, setCategoryInfo] = useState(null);
  const [activeSubcategory, setActiveSubcategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const { 
    detectIntent, 
    advanceStage, 
    sessionGuideVisible, 
    toggleComparisonItem,
    isItemInComparison 
  } = useSession();

  useEffect(() => {
    // Initial setup on mount
    detectIntent(category);
    advanceStage('exploring');
    
    const fetchCategoryDetails = async () => {
      try {
        const cats = await getCategories();
        const info = cats.find((c) => c.id === category || c.name.toLowerCase() === category);
        if (info) {
          setCategoryInfo(info);
        } else {
          setCategoryInfo({ 
            name: category.charAt(0).toUpperCase() + category.slice(1), 
            emoji: '🌟', 
            description: `Explore top options in ${category}` 
          });
        }
      } catch (e) {
        setCategoryInfo({ name: category, emoji: '🌟', description: '' });
      }
    };
    
    fetchCategoryDetails();
  }, [category, detectIntent, advanceStage]);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        const filters = { category: category };
        if (activeSubcategory !== 'All') {
          filters.subcategory = activeSubcategory.toLowerCase();
        }
        const data = await getContent(filters);
        setItems(data);
      } catch (err) {
        console.error('Failed to fetch explore items:', err);
        setError('Failed to fetch items');
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, [category, activeSubcategory]);

  const handleSubcategoryClick = (sub) => {
    setActiveSubcategory(sub);
    if (sub !== 'All') {
      detectIntent(sub.toLowerCase());
    } else {
      detectIntent(category);
    }
  };

  const handleCardClick = (item) => {
    advanceStage('viewing');
    navigate(`/details/${item.id}`);
  };

  return (
    <div className="explore-page">
      <Navbar />
      <div className="container" style={{ paddingTop: 'var(--navbar-height)' }}>
        
        <div className="breadcrumb animate-fade-in">
          <Link to="/" className="breadcrumb-link">Home</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{categoryInfo?.name || category}</span>
        </div>

        <section className="explore__header glass-card animate-fade-in-up">
          <div className="explore__header-emoji">{categoryInfo?.emoji || categoryInfo?.icon || '🌟'}</div>
          <div>
            <h1 className="explore__title">{categoryInfo?.name || category}</h1>
            <p className="explore__description">{categoryInfo?.description}</p>
          </div>
        </section>

        {category?.toLowerCase() === 'sports' && (
          <div className="explore__subcategories animate-fade-in-up">
            {SPORTS_SUBCATEGORIES.map((sub) => (
              <button
                key={sub}
                className={`filter-pill ${activeSubcategory === sub ? 'active' : ''}`}
                onClick={() => handleSubcategoryClick(sub)}
              >
                {sub}
              </button>
            ))}
          </div>
        )}

        <div className="explore__results">
          {loading ? (
            <div className="explore__grid">
              {[1, 2, 3, 4, 5, 6].map((i) => <div key={i} className="skeleton-card glass-card"></div>)}
            </div>
          ) : error ? (
            <div className="error-state glass-card">{error}</div>
          ) : items.length === 0 ? (
            <div className="empty-state glass-card">
              <p>No options found in this category.</p>
            </div>
          ) : (
            <div className="explore__grid stagger-children">
              {items.map((item) => {
                const inCompare = isItemInComparison(item.id);
                return (
                  <div key={item.id} className="explore__card-wrapper" onClick={() => handleCardClick(item)}>
                    <ContentCard 
                      item={item} 
                      showCompareBtn={true}
                      isCompared={inCompare}
                      onCompare={(e) => {
                        if (e && e.stopPropagation) e.stopPropagation();
                        toggleComparisonItem(item);
                      }}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
      
      {sessionGuideVisible && <SessionGuide />}
    </div>
  );
};

export default Explore;
