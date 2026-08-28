import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { contentItems, intentMessages } from '../data/mockData';

const SessionContext = createContext(null);

export function SessionProvider({ children }) {
  const [currentIntent, setCurrentIntent] = useState('Football Exploration');
  const [detectedCategory, setDetectedCategory] = useState('football');
  const [intentConfidence, setIntentConfidence] = useState(87);
  const [sessionStage, setSessionStage] = useState('browsing');
  const [viewedItems, setViewedItems] = useState([]);
  const [comparisonItems, setComparisonItems] = useState([
    contentItems[0], // Premier League
    contentItems[1], // Champions League
  ]);
  const [selectedItem, setSelectedItem] = useState(contentItems[0]);
  const [journeyLog, setJourneyLog] = useState([
    { step: 'Started', time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) },
  ]);
  const [sessionGuideVisible, setSessionGuideVisible] = useState(true);
  const [sessionGuideDismissed, setSessionGuideDismissed] = useState(false);

  const addViewedItem = useCallback((item) => {
    if (!item) return;
    setViewedItems((prev) => {
      if (prev.find((i) => i.id === item.id)) return prev;
      return [...prev, item];
    });
  }, []);

  const addComparisonItem = useCallback((item) => {
    if (!item) return;
    setComparisonItems((prev) => {
      if (prev.find((i) => i.id === item.id)) return prev;
      if (prev.length >= 3) {
        // Keep max 3 items, replace the oldest non-selected or first
        return [...prev.slice(1), item];
      }
      return [...prev, item];
    });
  }, []);

  const removeComparisonItem = useCallback((itemId) => {
    setComparisonItems((prev) => prev.filter((i) => i.id !== itemId));
  }, []);

  const toggleComparisonItem = useCallback((item) => {
    if (!item) return;
    setComparisonItems((prev) => {
      const exists = prev.find((i) => i.id === item.id);
      if (exists) {
        return prev.filter((i) => i.id !== item.id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), item];
      }
      return [...prev, item];
    });
  }, []);

  const isItemInComparison = useCallback((itemId) => {
    return comparisonItems.some((i) => i.id === itemId);
  }, [comparisonItems]);

  const detectIntent = useCallback((category) => {
    if (!category) return;
    const cat = category.toLowerCase();
    setDetectedCategory(cat);
    
    const info = intentMessages[cat] || intentMessages.default;
    setCurrentIntent(info.intent || `${category.charAt(0).toUpperCase() + category.slice(1)} Exploration`);
    setIntentConfidence(info.confidence || 75);

    if (!sessionGuideDismissed) {
      setSessionGuideVisible(true);
    }
  }, [sessionGuideDismissed]);

  const advanceStage = useCallback((stage) => {
    setSessionStage(stage);
    const labelMap = {
      browsing: 'Started',
      exploring: 'Explored',
      viewing: 'Viewed',
      comparing: 'Compared',
      reviewing: 'Reviewed',
      completed: 'Completed',
    };
    const stepLabel = labelMap[stage] || stage;
    setJourneyLog((prev) => {
      if (prev.find((j) => j.step === stepLabel)) return prev;
      return [
        ...prev,
        { step: stepLabel, time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) },
      ];
    });
  }, []);

  const dismissGuide = useCallback(() => {
    setSessionGuideVisible(false);
    setSessionGuideDismissed(true);
  }, []);

  const showGuide = useCallback(() => {
    setSessionGuideDismissed(false);
    setSessionGuideVisible(true);
  }, []);

  const resetSession = useCallback(() => {
    setCurrentIntent('Football Exploration');
    setDetectedCategory('football');
    setIntentConfidence(87);
    setSessionStage('browsing');
    setViewedItems([]);
    setComparisonItems([contentItems[0], contentItems[1]]);
    setSelectedItem(contentItems[0]);
    setJourneyLog([
      { step: 'Started', time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) },
    ]);
    setSessionGuideVisible(true);
    setSessionGuideDismissed(false);
  }, []);

  const value = {
    currentIntent,
    detectedCategory,
    intentConfidence,
    sessionStage,
    viewedItems,
    comparisonItems,
    selectedItem,
    journeyLog,
    sessionGuideVisible,
    sessionGuideDismissed,
    setCurrentIntent,
    setDetectedCategory,
    setIntentConfidence,
    setSessionStage,
    setSelectedItem,
    addViewedItem,
    addComparisonItem,
    removeComparisonItem,
    toggleComparisonItem,
    isItemInComparison,
    detectIntent,
    advanceStage,
    dismissGuide,
    showGuide,
    setSessionGuideVisible,
    resetSession,
  };

  return (
    <SessionContext.Provider value={value}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used within SessionProvider');
  return ctx;
}

export default SessionContext;
