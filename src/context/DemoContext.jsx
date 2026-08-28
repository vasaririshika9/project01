import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { demoPresets } from '../data/mockData';

const DemoContext = createContext(null);

export function DemoProvider({ children }) {
  const [demoMode, setDemoMode] = useState(false);
  const [demoPanel, setDemoPanel] = useState(false);
  const [overrides, setOverrides] = useState({
    intentConfidence: null,
    detectedIntent: null,
    safetyActive: true,
    safetyOverrideActive: false,
    sessionStage: null,
  });

  // Hidden keyboard shortcut: Ctrl+Shift+D
  useEffect(() => {
    const handler = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'D') {
        e.preventDefault();
        setDemoMode((prev) => !prev);
        setDemoPanel((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const applyPreset = useCallback((presetName) => {
    const preset = demoPresets[presetName];
    if (preset) {
      setOverrides({ ...overrides, ...preset });
    }
  }, [overrides]);

  const setOverride = useCallback((key, value) => {
    setOverrides((prev) => ({ ...prev, [key]: value }));
  }, []);

  const clearOverrides = useCallback(() => {
    setOverrides({
      intentConfidence: null,
      detectedIntent: null,
      safetyActive: true,
      safetyOverrideActive: false,
      sessionStage: null,
    });
  }, []);

  const value = {
    demoMode,
    demoPanel,
    overrides,
    setDemoMode,
    setDemoPanel,
    applyPreset,
    setOverride,
    clearOverrides,
  };

  return (
    <DemoContext.Provider value={value}>
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo must be used within DemoProvider');
  return ctx;
}

export default DemoContext;
