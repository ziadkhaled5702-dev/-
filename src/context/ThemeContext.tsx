import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  isGrayscale: boolean;
  toggleTheme: () => void;
  toggleGrayscale: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('theme');
    return (saved as Theme) || 'dark';
  });

  const [isGrayscale, setIsGrayscale] = useState<boolean>(() => {
    return localStorage.getItem('grayscale') === 'true';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isGrayscale) {
      root.classList.add('grayscale');
    } else {
      root.classList.remove('grayscale');
    }
    localStorage.setItem('grayscale', String(isGrayscale));
  }, [isGrayscale]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const toggleGrayscale = () => {
    setIsGrayscale((prev) => !prev);
  };

  return (
    <ThemeContext.Provider value={{ theme, isGrayscale, toggleTheme, toggleGrayscale }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
