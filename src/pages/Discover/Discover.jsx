import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import ContentCard from '../../components/ContentCard/ContentCard';
import SessionGuide from '../../components/SessionGuide/SessionGuide';
import { getContent } from '../../services/api';
import { useSession } from '../../context/SessionContext';
import './Discover.css';

const CATEGORIES = ['All', 'Sports', 'Games', 'Entertainment', 'Live Events'];

const Discover = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  
  const { 
    sessionStage, 
    detectIntent, 
    advanceStage, 
    addComparisonItem,
    toggleComparisonItem,
    isItemInComparison,
    sessionGuideVisible 
  } = useSession();

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);
        const filters = {};
        if (searchTerm) filters.search = searchTerm;
        if (activeCategory !== 'All') filters.category = activeCategory.toLowerCase();
        
        const data = await getContent(filters);
        setResults(data);
      } catch (err) {
        console.error('Error fetching discover items:', err);
        setError('Failed to fetch content. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      fetchResults();
    }, 200);
    return () => clearTimeout(timer);
  }, [searchTerm, activeCategory]);

  const handleCategoryFilter = (cat) => {
    setActiveCategory(cat);
    if (cat !== 'All') {
      detectIntent(cat.toLowerCase());
      advanceStage('exploring');
    }
  };

  const handleCardClick = (item) => {
    if (item.category?.toLowerCase() === 'football' || item.subcategory?.toLowerCase() === 'football') {
      detectIntent('football');
    } else if (item.subcategory) {
      detectIntent(item.subcategory);
    }
    advanceStage('viewing');
    navigate(`/details/${item.id}`);
  };

  return (
    <div className="discover-page">
      <Navbar />
      <div className="container" style={{ paddingTop: 'var(--navbar-height)' }}>
        
        {/* Search Header */}
        <div className="discover__search-section glass-card animate-fade-in-up">
          <div className="search-input-wrapper">
            <span className="search-icon">🔍</span>
            <input 
              type="text" 
              className="search-input"
              placeholder="Search for premier fixtures, games, tournaments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button 
                className="search-clear-btn" 
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="discover__filters animate-fade-in-up">
          <div className="filters-scroll">
            {CATEGORIES.map((cat) => (
              <button 
                key={cat}
                className={`filter-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => handleCategoryFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Grid */}
        <div className="discover__results">
          {loading ? (
            <div className="discover__grid">
              {[1, 2, 3, 4, 5, 6].map((i) => <div key={i} className="skeleton-card glass-card"></div>)}
            </div>
          ) : error ? (
            <div className="error-state glass-card">{error}</div>
          ) : results.length === 0 ? (
            <div className="empty-state glass-card">
              <p>No results found matching "{searchTerm}". Try exploring Sports or Games.</p>
              <button className="btn btn--outline" onClick={() => { setSearchTerm(''); setActiveCategory('All'); }}>
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="discover__grid stagger-children">
              {results.map((item) => {
                const inCompare = isItemInComparison(item.id);
                return (
                  <div key={item.id} className="discover__card-wrapper" onClick={() => handleCardClick(item)}>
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

export default Discover;
