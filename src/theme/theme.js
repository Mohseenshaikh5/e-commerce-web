import { createTheme } from '@mui/material/styles';

const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === 'light'
      ? {
          // Palette for Light Mode
          primary: {
            main: '#4f46e5', // Deep Indigo
            light: '#818cf8',
            dark: '#3730a3',
            contrastText: '#ffffff',
          },
          secondary: {
            main: '#d97706', // Premium Amber
            light: '#f59e0b',
            dark: '#b45309',
            contrastText: '#ffffff',
          },
          background: {
            default: '#f8fafc', // Slate 50
            paper: '#ffffff',
            neutral: '#f1f5f9',
          },
          text: {
            primary: '#0f172a', // Slate 900
            secondary: '#475569', // Slate 600
            disabled: '#94a3b8',
          },
          divider: '#e2e8f0',
        }
      : {
          // Palette for Dark Mode
          primary: {
            main: '#818cf8', // Bright Indigo
            light: '#a5b4fc',
            dark: '#4f46e5',
            contrastText: '#0f172a',
          },
          secondary: {
            main: '#fbbf24', // Warm Amber Gold
            light: '#fde047',
            dark: '#d97706',
            contrastText: '#0f172a',
          },
          background: {
            default: '#070a13', // Deep Obsidian Space
            paper: '#0f1626', // Rich Slate-900 equivalent
            neutral: '#1e293b',
          },
          text: {
            primary: '#f8fafc', // Slate 50
            secondary: '#94a3b8', // Slate 400
            disabled: '#64748b',
          },
          divider: '#1e293b',
        }),
  },
  typography: {
    fontFamily: '"Inter", "Helvetica", "Arial", sans-serif',
    h1: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 800,
    },
    h2: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 700,
    },
    h3: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 700,
    },
    h4: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 600,
    },
    h5: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 600,
    },
    h6: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 600,
    },
    subtitle1: {
      fontWeight: 500,
    },
    subtitle2: {
      fontWeight: 500,
    },
    button: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 600,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 24, // Rounded buttons
          padding: '8px 22px',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: mode === 'light' 
              ? '0 4px 12px 0 rgba(79, 70, 229, 0.25)' 
              : '0 4px 16px 0 rgba(129, 140, 248, 0.3)',
            transform: 'translateY(-1px)',
          },
        },
        containedSecondary: {
          '&:hover': {
            boxShadow: mode === 'light' 
              ? '0 4px 12px 0 rgba(217, 119, 6, 0.25)' 
              : '0 4px 16px 0 rgba(251, 191, 36, 0.3)',
          }
        }
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
          backgroundImage: 'none',
          border: mode === 'light' ? '1px solid #f1f5f9' : '1px solid #1e293b',
          boxShadow: mode === 'light' 
            ? '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)'
            : '0 4px 6px -1px rgba(0, 0, 0, 0.2), 0 2px 4px -1px rgba(0, 0, 0, 0.1)',
          '&:hover': {
            transform: 'translateY(-4px)',
            borderColor: mode === 'light' ? '#e2e8f0' : '#334155',
            boxShadow: mode === 'light'
              ? '0 12px 20px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
              : '0 12px 24px -3px rgba(0, 0, 0, 0.3), 0 4px 8px -2px rgba(0, 0, 0, 0.2)',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: mode === 'light' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(7, 10, 19, 0.8)',
          backdropFilter: 'blur(12px)',
          color: mode === 'light' ? '#0f172a' : '#f8fafc',
          borderBottom: mode === 'light' ? '1px solid rgba(226, 232, 240, 0.8)' : '1px solid rgba(30, 41, 59, 0.8)',
          boxShadow: 'none',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});

export const getTheme = (mode) => createTheme(getDesignTokens(mode));
