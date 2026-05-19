import React, { createContext, useContext, useEffect, useState } from 'react';
import type { GameSettings } from '../types/game';

interface ThemeContextType {
  settings: GameSettings;
  updateSettings: (newSettings: Partial<GameSettings>) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<GameSettings>(() => {
    const saved = localStorage.getItem('wyr_settings');
    return saved ? JSON.parse(saved) : {
      darkMode: true,
      soundEnabled: true,
      hapticEnabled: true,
      language: 'en'
    };
  });

  useEffect(() => {
    localStorage.setItem('wyr_settings', JSON.stringify(settings));
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  const updateSettings = (newSettings: Partial<GameSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  return (
    <ThemeContext.Provider value={{ settings, updateSettings }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};
