
import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/discover/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/live-tv/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/login/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/media/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/movies/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/random/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/search/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/series/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/settings/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/watchlist/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        headline: ['var(--font-inter)', 'sans-serif'],
        code: ['monospace'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      backgroundImage: {
        
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        'light-sweep': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'subtle-pulse': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(125, 249, 255, 0.3)' },
          '50%': { boxShadow: '0 0 20px 5px rgba(125, 249, 255, 0)' },
        },
        'blob-1': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '25%': { transform: 'translate(20vw, -10vh) scale(1.1)' },
          '50%': { transform: 'translate(-20vw, 10vh) scale(0.9)' },
          '75%': { transform: 'translate(10vw, -5vh) scale(1.2)' },
        },
        'blob-2': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '25%': { transform: 'translate(-15vw, 15vh) scale(0.8)' },
          '50%': { transform: 'translate(15vw, -15vh) scale(1.2)' },
          '75%': { transform: 'translate(5vw, 5vh) scale(1.1)' },
        },
        'blob-3': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '25%': { transform: 'translate(10vw, 10vh) scale(1.2)' },
          '50%': { transform: 'translate(-10vw, -10vh) scale(0.8)' },
          '75%': { transform: 'translate(-5vw, 5vh) scale(1)' },
        },
        'fade-in-up': {
            '0%': {
                opacity: '0',
                transform: 'translateY(20px)'
            },
            '100%': {
                opacity: '1',
                transform: 'translateY(0)'
            },
        },
        'background-pan': {
            '0%': { backgroundPosition: '0% 50%' },
            '50%': { backgroundPosition: '100% 50%' },
            '100%': { backgroundPosition: '0% 50%' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'light-sweep': 'light-sweep 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'subtle-pulse': 'subtle-pulse 10s infinite',
        'blob-1': 'blob-1 30s infinite ease-in-out',
        'blob-2': 'blob-2 40s infinite ease-in-out',
        'blob-3': 'blob-3 50s infinite ease-in-out',
        'fade-in-up': 'fade-in-up 0.5s ease-out forwards',
        'background-pan': 'background-pan 10s linear infinite',
      },
      transitionTimingFunction: {
        'lux-ease': 'cubic-bezier(0.2, 0.9, 0.25, 1)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
