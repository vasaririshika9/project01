import React, { useState, useEffect, useRef } from 'react';
import { getSafetyInfo } from '../../services/api';
import './SafetyIndicator.css';

const SafetyIndicator = ({ compact }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [safetyInfo, setSafetyInfo] = useState(null);
  const modalRef = useRef(null);

  useEffect(() => {
    const fetchSafetyInfo = async () => {
      try {
        const info = await getSafetyInfo();
        setSafetyInfo(info);
      } catch (error) {
        console.error('Error fetching safety info:', error);
      }
    };
    fetchSafetyInfo();
  }, []);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const toggleModal = () => setIsOpen(!isOpen);

  if (compact) {
    return (
      <>
        <button 
          className="safety-indicator safety-indicator--compact" 
          onClick={toggleModal}
          title="Protections active"
        >
          <span className="safety-indicator__icon">🛡️</span>
        </button>
        {isOpen && safetyInfo && <SafetyModal info={safetyInfo} onClose={() => setIsOpen(false)} modalRef={modalRef} />}
      </>
    );
  }

  return (
    <>
      <button className="safety-indicator safety-indicator--full" onClick={toggleModal}>
        <span className="safety-indicator__icon">🛡️</span>
        <span className="safety-indicator__text">Responsible-play protections active</span>
      </button>
      {isOpen && safetyInfo && <SafetyModal info={safetyInfo} onClose={() => setIsOpen(false)} modalRef={modalRef} />}
    </>
  );
};

const SafetyModal = ({ info, onClose, modalRef }) => {
  return (
    <div className="safety-modal-overlay">
      <div className="safety-modal glass-card" ref={modalRef}>
        <button className="safety-modal__close" onClick={onClose} aria-label="Close">✕</button>
        <h2 className="safety-modal__title">{info?.title || 'Safety Protections'}</h2>
        <p className="safety-modal__description">{info?.description || 'Your protections are active.'}</p>
        
        <div className="safety-modal__points">
          {info?.points?.map((point, index) => (
            <div key={index} className="safety-point">
              <div className="safety-point__icon">{point.icon}</div>
              <div className="safety-point__content">
                <h3 className="safety-point__title">{point.title}</h3>
                <p className="safety-point__description">{point.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SafetyIndicator;
