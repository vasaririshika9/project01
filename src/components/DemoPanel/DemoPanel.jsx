import React from 'react';
import { useDemo } from '../../context/DemoContext';
import { useSession } from '../../context/SessionContext';
import { demoPresets } from '../../data/mockData';
import './DemoPanel.css';

const DemoPanel = () => {
  const { 
    demoMode, 
    setDemoMode, 
    overrides, 
    setOverride, 
    applyPreset, 
    clearOverrides 
  } = useDemo();
  
  const { 
    setCurrentIntent, 
    setIntentConfidence, 
    setSessionStage, 
    setSessionGuideVisible,
    sessionGuideVisible,
    resetSession,
    detectIntent
  } = useSession();

  if (!demoMode) return null;

  const handleIntentChange = (e) => {
    const newIntent = e.target.value;
    setOverride('detectedIntent', newIntent);
    detectIntent(newIntent);
  };

  const handleConfidenceChange = (e) => {
    const val = parseInt(e.target.value, 10);
    setOverride('intentConfidence', val);
    setIntentConfidence(val);
  };

  const handleStageChange = (e) => {
    const val = e.target.value;
    setOverride('sessionStage', val);
    setSessionStage(val);
  };

  const handleApplyPreset = (presetKey) => {
    applyPreset(presetKey);
    const preset = demoPresets[presetKey];
    if (preset) {
      setIntentConfidence(preset.intentConfidence);
      if (preset.detectedIntent) {
        detectIntent(preset.detectedIntent);
      }
      if (preset.sessionStage) {
        setSessionStage(preset.sessionStage);
      }
      setSessionGuideVisible(true);
    }
  };

  const handleResetAll = () => {
    clearOverrides();
    resetSession();
  };

  const currentConf = overrides?.intentConfidence !== undefined && overrides?.intentConfidence !== null
    ? overrides.intentConfidence
    : 87;

  return (
    <div className="demo-panel glass-card animate-slide-in-up">
      <div className="demo-panel__header">
        <div className="demo-panel__title-group">
          <span className="demo-icon">🎛️</span>
          <div>
            <h3 className="demo-panel__title">Hackathon Demo Controls</h3>
            <span className="demo-subtitle">Simulate real-time intent & safety states</span>
          </div>
        </div>
        <button 
          className="demo-panel__close"
          onClick={() => setDemoMode(false)}
          title="Close Demo Panel"
        >
          ✕
        </button>
      </div>

      <div className="demo-panel__content">
        
        {/* Preset Buttons */}
        <div className="demo-panel__presets">
          <label className="section-label">Quick Presets</label>
          <div className="preset-buttons">
            <button onClick={() => handleApplyPreset('highConfidence')}>⚡ High Confidence (92%)</button>
            <button onClick={() => handleApplyPreset('lowConfidence')}>🔍 Low Signal (35%)</button>
            <button onClick={() => handleApplyPreset('safetyOverride')}>🛡️ Safety Override</button>
            <button onClick={() => handleApplyPreset('completed')}>✅ Session Completed</button>
          </div>
        </div>

        {/* Sliders and Controls */}
        <div className="control-group">
          <div className="control-label-row">
            <label>Simulated Intent Confidence</label>
            <span className="control-val">{currentConf}%</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={currentConf}
            onChange={handleConfidenceChange}
            className="slider"
          />
        </div>

        <div className="control-group">
          <label>Active Category Focus</label>
          <select 
            value={overrides.detectedIntent || 'football'} 
            onChange={handleIntentChange}
            className="demo-select"
          >
            <option value="football">⚽ Football (Derby & Knockouts)</option>
            <option value="basketball">🏀 Basketball (NBA Primetime)</option>
            <option value="games">🎮 Casino & Poker Studios</option>
            <option value="explore">🧭 General Discovery</option>
          </select>
        </div>

        <div className="control-group">
          <label>Session Stage Progression</label>
          <select 
            value={overrides.sessionStage || 'exploring'} 
            onChange={handleStageChange}
            className="demo-select"
          >
            <option value="browsing">1. Browsing (Initial)</option>
            <option value="exploring">2. Exploring (Category)</option>
            <option value="viewing">3. Viewing (Details)</option>
            <option value="comparing">4. Comparing (Matrix)</option>
            <option value="reviewing">5. Reviewing (Check)</option>
            <option value="completed">6. Completed (Success)</option>
          </select>
        </div>

        <div className="control-row">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={overrides.safetyActive !== false}
              onChange={(e) => setOverride('safetyActive', e.target.checked)}
            />
            <span>🛡️ Responsible Protections Active</span>
          </label>
        </div>

        <div className="control-row">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={sessionGuideVisible}
              onChange={(e) => setSessionGuideVisible(e.target.checked)}
            />
            <span>🧠 Show Floating Session Guide</span>
          </label>
        </div>

      </div>

      <div className="demo-panel__footer">
        <button className="btn-reset" onClick={handleResetAll}>Reset Session State</button>
        <span className="shortcut-hint">Shortcut: Ctrl+Shift+D</span>
      </div>
    </div>
  );
};

export default DemoPanel;
