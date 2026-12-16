import { createContext, useContext, useMemo, useState, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { createMMKV } from 'react-native-mmkv';
import { lightColors, darkColors } from '../utils/theme';

type Mode = 'light' | 'dark' | 'system';
type Colors = typeof lightColors;

type ThemeContextType = {
  mode: Mode;
  isDark: boolean;
  colors: Colors;
  setMode: (mode: Mode) => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);
const storage = createMMKV();

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [mode, setModeState] = useState<Mode>(
    () => (storage.getString('themeMode') as Mode) ?? 'system',
  );

  const setMode = (newMode: Mode) => {
    setModeState(newMode);
    storage.set('themeMode', newMode);
  };

  const isDark = (mode === 'system' ? systemScheme : mode) === 'dark';

  const value = useMemo(
    () => ({
      mode,
      isDark,
      colors: isDark ? darkColors : lightColors,
      setMode,
    }),
    [mode, isDark],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useAppTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useAppTheme must be used inside ThemeProvider');
  }
  return ctx;
}
