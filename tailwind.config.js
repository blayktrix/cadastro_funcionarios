export default {
  theme: {
    extend: {
      colors: {
        // Cores Primárias - Laranja
        primary: {
          50: '#fff8f0',
          100: '#ffeee0',
          200: '#ffd4b8',
          300: '#ffba90',
          400: '#ff9f5a',
          500: '#ff8633', // Laranja Principal
          600: '#e67c2d',
          700: '#cc6f27',
          800: '#b36221',
          900: '#8a4a19',
          950: '#4a2810',
        },
        // Cores Secundárias - Cinza Escuro
        secondary: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
          950: '#0a0f1a',
        },
        // Cores de Background
        background: {
          light: '#ffffff',
          DEFAULT: '#f9fafb',
          dark: '#111827',
          darkest: '#0a0f1a',
        },
        // Cores Semânticas - Status
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          300: '#86efac',
          500: '#22c55e',
          700: '#15803d',
          900: '#0b4f1c',
        },
        error: {
          50: '#fef2f2',
          100: '#fee2e2',
          300: '#fca5a5',
          500: '#ef4444',
          700: '#b91c1c',
          900: '#7f1d1d',
        },
        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          300: '#fcd34d',
          500: '#eab308',
          700: '#b45309',
          900: '#713f12',
        },
        info: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          300: '#7dd3fc',
          500: '#0ea5e9',
          700: '#0369a1',
          900: '#082f49',
        },
        // Cores de Texto
        text: {
          primary: '#f9fafb',
          secondary: '#d1d5db',
          light: '#9ca3af',
          muted: '#6b7280',
          inverse: '#111827',
        },
        // Cores de Border
        border: {
          light: '#e5e7eb',
          DEFAULT: '#d1d5db',
          dark: '#6b7280',
        },
      },
      backgroundColor: {
        primary: '#ff8633',
        secondary: '#1f2937',
        success: '#22c55e',
        error: '#ef4444',
        warning: '#eab308',
        info: '#0ea5e9',
      },
      textColor: {
        primary: '#f9fafb',
        secondary: '#d1d5db',
        accent: '#ff8633',
      },
      borderColor: {
        primary: '#ff8633',
        secondary: '#1f2937',
      },
    },
  },
  plugins: [],
}
