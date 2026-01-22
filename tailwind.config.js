/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // === COLORS ===
      colors: {
        // Primary Brand Colors
        primary: {
          'deep-navy': '#0a192f',
          'deep-pine': '#053338',
          'dark-teal': '#004d40',
          'teal': '#00796b',
          'sea-green': '#009384',
          'bright-teal': '#00a99d',
        },
        // Neutral Colors
        neutral: {
          'primary-text': '#0a192f',
          'medium-gray': '#6c757d',
          'light-gray': '#f8f9fa',
          'white': '#FFFFFF',
          'black': '#000000',
        },
        // Functional Colors
        functional: {
          'success': '#28a745',
          'warning': '#ffc107',
          'error': '#dc3545',
          'info': '#17a2b8',
        },
      },

      // === TYPOGRAPHY ===
      fontFamily: {
        'heading': ['"DM Serif Display"', 'serif'],
        'body': ['Inter', 'sans-serif'],
      },
      fontSize: {
        'display': ['4rem', { lineHeight: '1.1', fontWeight: '400' }],    // 64px
        'h1': ['3rem', { lineHeight: '1.2', fontWeight: '400' }],         // 48px
        'h2': ['2.5rem', { lineHeight: '1.2', fontWeight: '400' }],       // 40px
        'h3': ['2rem', { lineHeight: '1.3', fontWeight: '400' }],         // 32px
        'h4': ['1.5rem', { lineHeight: '1.4', fontWeight: '600' }],       // 24px
        'h5': ['1.25rem', { lineHeight: '1.5', fontWeight: '600' }],      // 20px
        'h6': ['1rem', { lineHeight: '1.5', fontWeight: '600' }],         // 16px
        'body-lg': ['1.125rem', { lineHeight: '1.6', fontWeight: '400' }], // 18px
        'body': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],       // 16px
        'body-sm': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }], // 14px
        'body-xs': ['0.75rem', { lineHeight: '1.5', fontWeight: '400' }], // 12px
        'caption': ['0.75rem', { lineHeight: '1.3', fontWeight: '400' }], // 12px
      },
      fontWeight: {
        'light': '300',
        'regular': '400',
        'medium': '500',
        'semibold': '600',
        'bold': '700',
      },

      // === SPACING ===
      spacing: {
        'xs': '0.25rem',   // 4px
        'sm': '0.5rem',    // 8px
        'md': '1rem',      // 16px
        'lg': '1.5rem',    // 24px
        'xl': '2rem',      // 32px
        '2xl': '3rem',     // 48px
        '3xl': '4rem',     // 64px
      },

      // === BORDER RADIUS ===
      borderRadius: {
        'sm': '0.125rem',  // 2px
        'md': '0.25rem',   // 4px
        'lg': '0.5rem',    // 8px
        'xl': '1rem',      // 16px
        'full': '9999px',
      },

      // === GRADIENTS ===
      backgroundImage: {
        'brand-gradient': 'linear-gradient(to right, #0a192f, #004d40, #00796b, #00a99d)',
        'brand-gradient-vertical': 'linear-gradient(to bottom, #0a192f, #004d40, #00796b, #00a99d)',
        'brand-gradient-radial': 'radial-gradient(circle, #00a99d, #00796b, #004d40, #0a192f)',
      },

      // === BOX SHADOW ===
      boxShadow: {
        'card': '0 2px 8px rgba(10, 25, 47, 0.08)',
        'card-hover': '0 4px 16px rgba(10, 25, 47, 0.12)',
        'elevated': '0 8px 24px rgba(10, 25, 47, 0.16)',
        'focus-teal': '0 0 0 3px rgba(0, 169, 157, 0.3)',
      },

      // === ANIMATIONS ===
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'fade-in-up': 'fadeInUp 0.4s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(-10px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },

      // === TRANSITIONS ===
      transitionDuration: {
        'fast': '150ms',
        'normal': '300ms',
        'slow': '500ms',
      },
    },
  },
  plugins: [
    require('daisyui'),
  ],
  daisyui: {
    themes: [
      {
        'amicus-light': {
          'primary': '#00796b',           // Teal
          'primary-focus': '#004d40',     // Dark Teal
          'primary-content': '#FFFFFF',

          'secondary': '#0a192f',         // Deep Navy
          'secondary-focus': '#053338',   // Deep Pine
          'secondary-content': '#FFFFFF',

          'accent': '#00a99d',            // Bright Teal
          'accent-focus': '#009384',      // Sea Green
          'accent-content': '#FFFFFF',

          'neutral': '#0a192f',           // Deep Navy
          'neutral-focus': '#053338',
          'neutral-content': '#FFFFFF',

          'base-100': '#FFFFFF',          // White
          'base-200': '#f8f9fa',          // Light Gray
          'base-300': '#dee2e6',          // Border Gray
          'base-content': '#0a192f',      // Primary Text

          'info': '#17a2b8',
          'info-content': '#FFFFFF',

          'success': '#28a745',
          'success-content': '#FFFFFF',

          'warning': '#ffc107',
          'warning-content': '#0a192f',

          'error': '#dc3545',
          'error-content': '#FFFFFF',

          // Custom CSS variables
          '--rounded-box': '0.5rem',
          '--rounded-btn': '0.25rem',
          '--rounded-badge': '9999px',
          '--animation-btn': '0.25s',
          '--animation-input': '0.2s',
          '--btn-focus-scale': '0.98',
          '--border-btn': '1px',
          '--tab-border': '1px',
          '--tab-radius': '0.5rem',
        },
      },
      {
        'amicus-dark': {
          'primary': '#00a99d',           // Bright Teal
          'primary-focus': '#00796b',     // Teal
          'primary-content': '#0a192f',   // Deep Navy

          'secondary': '#009384',         // Sea Green
          'secondary-focus': '#00796b',   // Teal
          'secondary-content': '#FFFFFF',

          'accent': '#00a99d',            // Bright Teal
          'accent-focus': '#009384',      // Sea Green
          'accent-content': '#0a192f',

          'neutral': '#f8f9fa',           // Light Gray
          'neutral-focus': '#dee2e6',
          'neutral-content': '#0a192f',

          'base-100': '#0a192f',          // Deep Navy
          'base-200': '#112240',          // Slightly lighter navy
          'base-300': '#1d3a5f',          // Even lighter navy
          'base-content': '#f8f9fa',      // Light text

          'info': '#17a2b8',
          'info-content': '#FFFFFF',

          'success': '#28a745',
          'success-content': '#FFFFFF',

          'warning': '#ffc107',
          'warning-content': '#0a192f',

          'error': '#dc3545',
          'error-content': '#FFFFFF',

          // Custom CSS variables
          '--rounded-box': '0.5rem',
          '--rounded-btn': '0.25rem',
          '--rounded-badge': '9999px',
          '--animation-btn': '0.25s',
          '--animation-input': '0.2s',
          '--btn-focus-scale': '0.98',
          '--border-btn': '1px',
          '--tab-border': '1px',
          '--tab-radius': '0.5rem',
        },
      },
    ],
    darkTheme: 'amicus-dark',
    base: true,
    styled: true,
    utils: true,
    logs: false,
  },
}
