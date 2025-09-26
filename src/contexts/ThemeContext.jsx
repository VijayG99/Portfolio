import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// Avoid confusion with MUI's internal hook
const AppThemeContext = createContext(null);

export const useTheme = () => {
  const ctx = useContext(AppThemeContext);
  if (!ctx) throw new Error('useAppTheme must be used within ThemeContextProvider');
  return ctx;
};

export const ThemeContextProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('darkMode');
      return saved ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('darkMode', JSON.stringify(darkMode));
    } catch {}
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [darkMode]);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? 'dark' : 'light',

          // Primary/secondary tuned to remain legible on both modes
          primary: {
            main: darkMode ? '#60a5fa' : '#2563eb', // blue-400 / blue-600
            dark: darkMode ? '#3b82f6' : '#1e40af',
            light: darkMode ? '#93c5fd' : '#60a5fa',
            contrastText: '#ffffff',
          },
          secondary: {
            main: darkMode ? '#fbbf24' : '#f59e0b', // amber-400 / amber-500
            dark: darkMode ? '#f59e0b' : '#d97706',
            light: darkMode ? '#fcd34d' : '#fbbf24',
            contrastText: '#111827',
          },

          // Backgrounds selected to maximize text contrast
          background: {
            default: darkMode ? '#0b1220' : '#f8fafc', // deep navy / slate-50
            paper: darkMode ? '#111827' : '#ffffff',   // slate-900 / white
          },

          // Text colors with clear contrast against backgrounds
          text: {
            primary: darkMode ? '#e5e7eb' : '#0f172a',   // gray-200 / slate-900
            secondary: darkMode ? '#cbd5e1' : '#334155', // slate-300 / slate-700
            disabled: darkMode ? '#94a3b8' : '#94a3b8',  // slate-400 (both)
          },

          // Subtle divider that’s visible in both modes
          divider: darkMode ? 'rgba(148,163,184,0.28)' : 'rgba(2,6,23,0.12)',
        },

        // Typography explicitly binds to palette.text to ensure visibility
        typography: {
          fontFamily: '"Inter","Roboto","Helvetica","Arial",sans-serif',
          h1: { fontWeight: 800, letterSpacing: '-0.02em', color: 'inherit' },
          h2: { fontWeight: 800, letterSpacing: '-0.02em', color: 'inherit' },
          h3: { fontWeight: 800, letterSpacing: '-0.01em', color: 'inherit' },
          h4: { fontWeight: 700, color: 'inherit' },
          h5: { fontWeight: 700, color: 'inherit' },
          h6: { fontWeight: 700, color: 'inherit' },
          subtitle1: { color: 'inherit' },
          subtitle2: { color: 'inherit' },
          body1: { color: 'inherit', lineHeight: 1.7 },
          body2: { color: 'inherit', lineHeight: 1.65 },
          caption: { color: 'inherit' },
          overline: { color: 'inherit' },
          button: { textTransform: 'none', fontWeight: 600 },
        },

        shape: { borderRadius: 12 },

        components: {
          // Ensures base text/background have sufficient contrast and exposes CSS vars for Tailwind utilities if needed
          MuiCssBaseline: {
            styleOverrides: (theme) => ({
              ':root': {
                '--app-bg': theme.palette.background.default,
                '--card-bg': theme.palette.background.paper,
                '--text': theme.palette.text.primary,
                '--muted': theme.palette.text.secondary,
                '--primary': theme.palette.primary.main,
                '--accent': theme.palette.secondary.main,
                colorScheme: theme.palette.mode, // helps some browsers render native UI consistently
              },
              'html, body, #root': {
                height: '100%',
              },
              body: {
                backgroundColor: theme.palette.background.default,
                color: theme.palette.text.primary, // critical: makes all plain text readable
              },
              '::selection': {
                background: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
              },
            }),
          },

          // Card maintains borders/dividers visible in both modes
          MuiCard: {
            styleOverrides: {
              root: ({ theme }) => ({
                backgroundColor: theme.palette.background.paper,
                border: `1px solid ${theme.palette.divider}`,
                transition: 'box-shadow .2s ease, transform .2s ease',
              }),
            },
          },

          // Buttons have proper contrast; contained uses primary.contrastText
          MuiButton: {
            styleOverrides: {
              root: { fontWeight: 700 },
              containedPrimary: ({ theme }) => ({
                color: theme.palette.primary.contrastText,
              }),
              outlined: ({ theme }) => ({
                borderColor: theme.palette.divider,
                color: theme.palette.text.primary,
                '&:hover': {
                  backgroundColor:
                    theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.04)' : 'rgba(2,6,23,0.04)',
                },
              }),
            },
          },

          // Chip uses readable text/badge backgrounds across modes
          MuiChip: {
            styleOverrides: {
              root: { fontWeight: 600 },
              filled: ({ theme }) => ({
                backgroundColor:
                  theme.palette.mode === 'dark' ? 'rgba(148,163,184,0.16)' : 'rgba(2,6,23,0.06)',
                color: theme.palette.text.primary,
              }),
              outlined: ({ theme }) => ({
                borderColor: theme.palette.divider,
                color: theme.palette.text.primary,
              }),
            },
          },

          // Typography inherits color so it always uses palette.text.* based on the container
          MuiTypography: {
            defaultProps: {
              color: 'inherit',
            },
          },

          // Inputs and labels stay visible in both modes
          MuiTextField: {
            styleOverrides: {
              root: ({ theme }) => ({
                '& .MuiInputBase-input': {
                  color: theme.palette.text.primary,
                },
                '& .MuiInputLabel-root': {
                  color: theme.palette.text.secondary,
                },
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: theme.palette.divider,
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: theme.palette.text.secondary,
                },
              }),
            },
          },

          // Lists/dividers maintain visibility
          MuiDivider: {
            styleOverrides: {
              root: ({ theme }) => ({
                borderColor: theme.palette.divider,
              }),
            },
          },
        },
      }),
    [darkMode]
  );

  const toggleDarkMode = () => setDarkMode((v) => !v);

  return (
    <AppThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppThemeContext.Provider>
  );
};
