'use client';

import { createTheme, alpha } from '@mui/material/styles';
import { Montserrat, Raleway } from 'next/font/google';

const montserrat = Montserrat({
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ['latin'],
  display: 'swap',
});

const raleway = Raleway({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
});

// Brand Palette - Celion Orange
const brand = {
  50: '#FFF3E0', // Light orange
  100: '#FFE0B2',
  200: '#FFCC80',
  300: '#FFB74D',
  400: '#FFA726',
  500: '#FF9800', // Main standard orange
  600: '#FB8C00',
  700: '#F57C00', // Darker orange
  800: '#EF6C00',
  900: '#E65100', // Deepest orange
};

const gray = {
  50: '#FAFAFA',
  100: '#F5F5F5',
  200: '#EEEEEE',
  300: '#E0E0E0',
  400: '#BDBDBD',
  500: '#9E9E9E',
  600: '#757575',
  700: '#616161',
  800: '#424242',
  900: '#212121',
};

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#FF6600', // Specific Celion Orange
      light: brand[300],
      dark: brand[900],
      contrastText: '#fff',
    },
    secondary: {
      main: '#000000',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#FFFFFF',
      paper: '#F5F5F5',
    },
    text: {
      primary: gray[900],
      secondary: gray[600],
    },
  },
  typography: {
    fontFamily: `${montserrat.style.fontFamily}, ${raleway.style.fontFamily}, Arial, sans-serif`,
    h1: {
      fontSize: '3.5rem',
      fontWeight: 800,
      lineHeight: 1.1,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontSize: '2.5rem',
      fontWeight: 800,
      lineHeight: 1.2,
      letterSpacing: '-0.01em',
    },
    h3: {
      fontSize: '2rem',
      fontWeight: 700,
    },
    button: {
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: ({ ownerState }) => ({
          borderRadius: 50,
          boxShadow: 'none',
          fontWeight: 700,
          '&:hover': {
            boxShadow: 'none',
          },
          ...(ownerState.variant === 'contained' &&
            ownerState.color === 'primary' && {
              color: '#fff',
              backgroundColor: '#FF6600',
              '&:hover': {
                backgroundColor: '#E65100',
              },
            }),
           ...(ownerState.variant === 'outlined' && { // Fix for outlined buttons
             borderColor: '#FF6600',
             color: '#FF6600',
             '&:hover': {
               borderColor: '#E65100',
               backgroundColor: alpha('#FF6600', 0.04),
             }
           }),
        }),
      },
      defaultProps: {
        disableElevation: true,
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          border: 'none',
          borderRadius: 20,
        },
      },
    },
  },
});

export default theme;
