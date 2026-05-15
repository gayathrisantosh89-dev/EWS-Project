/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Sidebar (dark navy)
        sidebar: {
          bg: '#0B1120',
          hover: '#131D31',
          active: '#1A2744',
          border: '#1E2D4A',
          text: '#94A3B8',
          'text-active': '#F1F5F9',
          icon: '#475569',
          'icon-active': '#60A5FA',
        },
        // Workspace (light)
        workspace: {
          bg: '#F8FAFC',
          card: '#FFFFFF',
          border: '#E2E8F0',
          'border-subtle': '#F1F5F9',
        },
        // EWS brand palette
        brand: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
        },
        // Risk severity
        risk: {
          critical: '#EF4444',
          'critical-bg': '#FEF2F2',
          'critical-border': '#FECACA',
          high: '#F97316',
          'high-bg': '#FFF7ED',
          'high-border': '#FED7AA',
          medium: '#EAB308',
          'medium-bg': '#FEFCE8',
          'medium-border': '#FEF08A',
          low: '#22C55E',
          'low-bg': '#F0FDF4',
          'low-border': '#BBF7D0',
          watch: '#8B5CF6',
          'watch-bg': '#F5F3FF',
          'watch-border': '#DDD6FE',
        },
        // Intelligence/AI accent
        intel: {
          accent: '#6366F1',
          glow: '#818CF8',
          muted: '#E0E7FF',
        },
        // Status
        status: {
          active: '#10B981',
          inactive: '#6B7280',
          pending: '#F59E0B',
          escalated: '#EF4444',
          resolved: '#3B82F6',
          closed: '#6B7280',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgb(0 0 0 / 0.05), 0 1px 2px -1px rgb(0 0 0 / 0.05)',
        'card-hover': '0 4px 16px 0 rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.06)',
        panel: '0 20px 60px -10px rgb(0 0 0 / 0.15), 0 4px 16px -4px rgb(0 0 0 / 0.1)',
        'risk-critical': '0 0 0 1px #EF4444, 0 0 12px 0 rgb(239 68 68 / 0.15)',
        'risk-high': '0 0 0 1px #F97316, 0 0 12px 0 rgb(249 115 22 / 0.12)',
        intel: '0 0 20px 0 rgb(99 102 241 / 0.15)',
        hero: '0 32px 64px -12px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.06)',
        'hero-glow': '0 0 40px -8px rgba(99,102,241,0.25)',
        'premium': '0 8px 32px -8px rgba(0,0,0,0.12), 0 2px 8px -2px rgba(0,0,0,0.08)',
      },
      borderRadius: {
        xl: '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        sidebar: '260px',
        topbar: '60px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-in-right': 'slideInRight 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-up': 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        'counter': 'counter 0.8s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(12px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      backgroundImage: {
        'gradient-sidebar': 'linear-gradient(180deg, #0B1120 0%, #0D1526 100%)',
        'gradient-card-intel': 'linear-gradient(135deg, #1E1B4B 0%, #1E3A8A 100%)',
        'gradient-risk-critical': 'linear-gradient(135deg, #7F1D1D 0%, #991B1B 100%)',
      },
    },
  },
  plugins: [],
}
