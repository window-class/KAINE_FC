import React, { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [color, setColor] = useState(localStorage.getItem('color') || 'light');

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('color', color);
  }, [color]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const setColorTheme = (newColor) => {
    setColor(newColor);
  };

  return (
    <ThemeContext.Provider value={{ theme, color, toggleTheme, setColorTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
