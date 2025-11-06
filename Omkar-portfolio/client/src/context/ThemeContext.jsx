import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  // Lock to dark mode only
  const isDark = true;

  useEffect(() => {
    // ensure document has dark class for any tailwind dark styles
    document.documentElement.classList.add('dark');
  }, []);

  const theme = {
    isDark,
    colors: {
      primary: '#00FF88',
      background: '#000000',
      text: '#FFFFFF',
      textSecondary: '#B0B0B0',
      cardBg: '#1A1A1A',
      border: '#333333',
    },
  };

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
};
