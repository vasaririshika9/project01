import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSession } from '../../context/SessionContext';
import { confirmAction } from '../../services/api';
import { contentItems } from '../../data/mockData';
import Navbar from '../../components/Navbar/Navbar';
import ConfidenceCheck from '../../components/ConfidenceCheck/ConfidenceCheck';
import SessionGuide from '../../components/SessionGuide/SessionGuide';
import './Review.css';

const Review = () => {
  const navigate = useNavigate();
  const { selectedItem, setSelectedItem, advanceStage, sessionGuideVisible } = useSession();
  const [isProcessing, setIsProcessing] = useState(false);
  
  useEffect(() => {
    advanceStage('reviewing');
  }, [advanceStage]);

  // If no selected item, use default item
  const itemToReview = selectedItem || contentItems[0];

  const handleConfirm = async () => {
    setIsProcessing(true);
    try {
      await confirmAction(itemToReview.id);
      navigate('/completion');
    } catch (error) {
      console.error('Confirmation failed', error);
      setIsProcessing(false);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="review-page">
      <Navbar />
      <div className="review-page__content container">
        
        {/* Breadcrumb */}
        <div className="breadcrumb animate-fade-in">
          <Link to="/" className="breadcrumb-link">Home</Link>
          <span className="breadcrumb-separator">/</span>
          <Link to="/discover" className="breadcrumb-link">Discover</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">Review Selection</span>
        </div>

        <div className="review-page__header animate-fade-in-up">
          <h1 className="review-page__title">Review Before You Continue</h1>
          <p className="review-page__subtitle">
            Zero pressure. Verify your choice with transparent data before moving forward.
          </p>
        </div>
        
        <div className="review-page__body animate-fade-in-up">
          {isProcessing ? (
            <div className="review-page__loading glass-card">
              <div className="spinner"></div>
              <h3>Confirming your session choice...</h3>
              <p>Applying transparent limits and updating your session timeline.</p>
            </div>
          ) : (
            <ConfidenceCheck 
              item={itemToReview}
              onBack={handleBack}
              onConfirm={handleConfirm}
            />
          )}
        </div>
      </div>

      {sessionGuideVisible && <SessionGuide />}
    </div>
  );
};

export default Review;
