import { StatusBar } from 'react-native';
import { useTheme } from './ThemeContext';

export const MyStatusBar = (props) => {
  const { dark, colors } = useTheme();

  return (
    <StatusBar
      animated={true}
      backgroundColor={colors.bg1}
      barStyle={dark ? "light-content" : "dark-content"}
      {...props} // Permet d'écraser des propriétés si besoin
    />
  );
};