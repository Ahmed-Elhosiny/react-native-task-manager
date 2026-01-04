import React, { createContext, useContext, useState, ReactNode } from 'react';

/**
 * Theme colors definition for light and dark modes
 */
interface ThemeColors {
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  primary: string;
  danger: string;
  border: string;
  inputBackground: string;
  completedTask: string;
  shadow: string;
}

/**
 * Theme context value interface
 */
interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
  colors: ThemeColors;
}

// Light theme colors
const lightColors: ThemeColors = {
  background: '#f5f5f5',
  surface: '#ffffff',
  text: '#1a1a1a',
  textSecondary: '#666666',
  primary: '#4a90d9',
  danger: '#e74c3c',
  border: '#e0e0e0',
  inputBackground: '#ffffff',
  completedTask: '#d4edda',
  shadow: '#000000',
};

// Dark theme colors
const darkColors: ThemeColors = {
  background: '#121212',
  surface: '#1e1e1e',
  text: '#ffffff',
  textSecondary: '#b0b0b0',
  primary: '#64b5f6',
  danger: '#ef5350',
  border: '#333333',
  inputBackground: '#2a2a2a',
  completedTask: '#1b3d2f',
  shadow: '#000000',
};

// Create context with undefined default
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * Theme Provider component
 * Wraps the app and provides theme context to all children
 */
interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  // Toggle between light and dark theme
  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  // Select colors based on current theme
  const colors = isDark ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * Custom hook to use theme context
 * Throws error if used outside ThemeProvider
 */
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
