/** @type {import('tailwindcss').Config} */
const COLORS = {
  green500: '#22C55E',
  white: '#FFFFFF',
  red700: '#B91C1C',
  slate50: '#F8FAFC',
  slate100: '#F1F5F9',
  slate200: '#E2E8F0',
  slate300: '#CBD5E1',
  slate400: '#94A3B8',
  slate500: '#64748B',
  slate600: '#475569',
  slate700: '#334155',
  slate800: '#1E293B',
  slate900: '#0F172A',
  sky300: '#7DD3FC',
  sky500: '#0EA5E9',
  sky600: '#0284C7'
};

module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', 'App.tsx'],
  theme: {
    extend: {
      colors: {
        transparent: 'transparent',
        mainSky: ({ opacityVariable, opacityValue }) => {
          return {
            light: COLORS.sky600,
            dark: COLORS.sky300
          };
        },
        screenTitle: () => {
          return {
            light: COLORS.slate700,
            dark: COLORS.slate100
          };
        },
        screenSubtitle: () => {
          return {
            light: COLORS.slate400,
            dark: COLORS.slate500
          };
        },
        screenVerified: () => {
          return {
            light: COLORS.sky600,
            dark: COLORS.sky300
          };
        },
        checkBoxFill: () => {
          return {
            light: COLORS.slate700,
            dark: COLORS.slate100
          };
        },
        checkBoxUnfill: () => {
          return {
            light: COLORS.slate100,
            dark: COLORS.slate700
          };
        },
        plusIcon: () => {
          return {
            light: COLORS.sky500,
            dark: COLORS.sky600
          };
        },
        remindCardBackground: () => {
          return {
            light: COLORS.slate100,
            dark: COLORS.slate900
          };
        },
        icon: COLORS.sky600,
        searchIcon: () => {
          return {
            light: COLORS.slate300,
            dark: COLORS.slate600
          };
        },
        iconContainer: () => {
          return {
            light: COLORS.slate50,
            dark: COLORS.slate900
          };
        },
        verifyClaimIcon: () => {
          return {
            light: COLORS.slate500,
            dark: COLORS.slate400
          };
        },
        secondaryBackground: () => {
          return {
            light: COLORS.slate100,
            dark: COLORS.slate800
          };
        },
        secondaryBorder: () => {
          return {
            light: COLORS.slate500,
            dark: COLORS.slate700
          };
        },
        shadowColor: () => {
          return {
            light: COLORS.slate300,
            dark: COLORS.slate700
          };
        },
        secondaryIcon: () => {
          return {
            light: COLORS.slate700,
            dark: COLORS.slate300
          };
        },
        background: {
          primary: COLORS.slate800,
          muted: COLORS.slate700,
          dark: {
            DEFAULT: COLORS.slate300,
            primary: COLORS.slate300,
            muted: COLORS.slate300
          }
        },
        foreground: {
          DEFAULT: COLORS.slate300,
          dark: {
            DEFAULT: COLORS.slate900
          }
        }
      }
    }
  },
  plugins: []
};
