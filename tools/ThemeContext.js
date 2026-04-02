// Pour le mode sombre

import { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const systemScheme = useColorScheme(); // Récupère le mode du téléphone
  const [isDark, setIsDark] = useState(systemScheme === 'dark');

  // Synchronise si le système change, sauf si l'utilisateur a déjà choisi
  useEffect(() => {
    setIsDark(systemScheme === 'dark');
  }, [systemScheme]);

  const toggleTheme = () => setIsDark(!isDark);

  const theme = {
    dark: isDark,
    colors: isDark ? DarkColors : LightColors,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};

// Hook personnalisé pour l'utiliser facilement
export const useTheme = () => useContext(ThemeContext);

const LightColors = { text1: 'rgba(63,67,89,1)',text2:'rgba(63,67,89,0.5)' , bg1: 'rgba(255,255,255,1)',bg2:'rgba(255,255,255,0.5)'  };
const DarkColors = { bg1: 'rgba(63,67,89,1)',bg2:'rgba(63,67,89,0.5)', text1: 'rgba(255,255,255,1)',text2:'rgba(255,255,255,0.5)' };