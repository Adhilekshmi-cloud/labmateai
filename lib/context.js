'use client';
import { createContext, useContext, useState, useCallback } from 'react';
import { experiments } from './data';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [uploadedExperiments, setUploadedExperiments] = useState(experiments);
  const [selectedExperiment, setSelectedExperiment] = useState(null);
  const [practiceHistory, setPracticeHistory] = useState([]);
  const [stats, setStats] = useState({
    experimentsCompleted: 0,
    fillBlanksCorrect: 0,
    fillBlanksTotal: 0,
    reconstructionsCompleted: 0,
    bugsFound: 0,
    bugsTotal: 0,
    vivaAnswered: 0,
    streak: 0,
  });

  const addPracticeResult = useCallback((result) => {
    setPracticeHistory(prev => [...prev, { ...result, timestamp: Date.now() }]);
    setStats(prev => {
      const updated = { ...prev };
      if (result.type === 'fill-blank') {
        updated.fillBlanksTotal += 1;
        if (result.correct) updated.fillBlanksCorrect += 1;
      } else if (result.type === 'reconstruction') {
        if (result.correct) updated.reconstructionsCompleted += 1;
      } else if (result.type === 'debug') {
        updated.bugsTotal += result.total;
        updated.bugsFound += result.found;
      } else if (result.type === 'viva') {
        updated.vivaAnswered += 1;
      }
      updated.streak = result.correct ? prev.streak + 1 : 0;
      return updated;
    });
  }, []);

  const value = {
    uploadedExperiments,
    setUploadedExperiments,
    selectedExperiment,
    setSelectedExperiment,
    practiceHistory,
    stats,
    addPracticeResult,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
