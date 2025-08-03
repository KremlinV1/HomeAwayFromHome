import React, { createContext, useContext, useState } from 'react';

const themes = {
  airbnb: {
    name: 'Airbnb Original',
    primary: '#FF5A5F',
    primaryHover: '#E04E53',
    secondary: '#F7F7F7',
    accent: '#00A699',
    background: '#FFFFFF',
    text: '#484848',
    textSecondary: '#767676',
    border: '#DDDDDD',
    shadow: 'rgba(0, 0, 0, 0.12)',
  },
  ocean: {
    name: 'Ocean Blue',
    primary: '#0077BE',
    primaryHover: '#005A8B',
    secondary: '#E6F3FF',
    accent: '#00A699',
    background: '#FFFFFF',
    text: '#484848',
    textSecondary: '#767676',
    border: '#DDDDDD',
    shadow: 'rgba(0, 119, 190, 0.12)',
  },
  forest: {
    name: 'Forest Green',
    primary: '#2E8B57',
    primaryHover: '#1F5F3F',
    secondary: '#E8F5E8',
    accent: '#FF6B35',
    background: '#FFFFFF',
    text: '#484848',
    textSecondary: '#767676',
    border: '#DDDDDD',
    shadow: 'rgba(46, 139, 87, 0.12)',
  },
  sunset: {
    name: 'Sunset Orange',
    primary: '#FF6B35',
    primaryHover: '#CC4A1C',
    secondary: '#FFF2E6',
    accent: '#2E8B57',
    background: '#FFFFFF',
    text: '#484848',
    textSecondary: '#767676',
    border: '#DDDDDD',
    shadow: 'rgba(255, 107, 53, 0.12)',
  },
  purple: {
    name: 'Royal Purple',
    primary: '#6B46C1',
    primaryHover: '#4C1D95',
    secondary: '#F3F0FF',
    accent: '#FF6B35',
    background: '#FFFFFF',
    text: '#484848',
    textSecondary: '#767676',
    border: '#DDDDDD',
    shadow: 'rgba(107, 70, 193, 0.12)',
  },
  rose: {
    name: 'Rose Gold',
    primary: '#E91E63',
    primaryHover: '#AD1457',
    secondary: '#FCE4EC',
    accent: '#00A699',
    background: '#FFFFFF',
    text: '#484848',
    textSecondary: '#767676',
    border: '#DDDDDD',
    shadow: 'rgba(233, 30, 99, 0.12)',
  },
};

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('airbnb');

  const theme = themes[currentTheme];

  const changeTheme = (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, themes, currentTheme, changeTheme }}>
      <div style={{
        '--theme-primary': theme.primary,
        '--theme-primary-hover': theme.primaryHover,
        '--theme-secondary': theme.secondary,
        '--theme-accent': theme.accent,
        '--theme-background': theme.background,
        '--theme-text': theme.text,
        '--theme-text-secondary': theme.textSecondary,
        '--theme-border': theme.border,
        '--theme-shadow': theme.shadow,
      }}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;

