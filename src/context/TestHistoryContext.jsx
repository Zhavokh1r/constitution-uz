import { createContext, useContext, useState, useEffect } from 'react';

const TestHistoryContext = createContext();

export const useTestHistory = () => {
  const context = useContext(TestHistoryContext);
  if (!context) {
    throw new Error('useTestHistory must be used within a TestHistoryProvider');
  }
  return context;
};

export const TestHistoryProvider = ({ children }) => {
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('testHistory');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('testHistory', JSON.stringify(history));
  }, [history]);

  const addTestResult = (result) => {
    setHistory((prev) => [
      {
        ...result,
        id: Date.now(),
        date: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <TestHistoryContext.Provider value={{ history, addTestResult, clearHistory }}>
      {children}
    </TestHistoryContext.Provider>
  );
};
