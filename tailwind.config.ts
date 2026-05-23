import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
      colors: {
        surface: 'rgba(255,255,255,0.04)',
        'surface-hover': 'rgba(255,255,255,0.07)',
        border: 'rgba(255,255,255,0.08)',
      },
      keyframes: {
        sway:         { '0%,100%': { transform: 'rotate(-1.5deg) translateY(0)' }, '50%': { transform: 'rotate(1.5deg) translateY(-3px)' } },
        bounce_plant: { '0%,100%': { transform: 'translateY(0) scale(1)' }, '30%': { transform: 'translateY(-14px) scale(1.08)' }, '65%': { transform: 'translateY(2px) scale(.97)' } },
        droop:        { '0%,100%': { transform: 'rotate(0deg)' }, '40%': { transform: 'rotate(-8deg) translateY(6px)' } },
        fadeUp:       { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        pop:          { '0%': { transform: 'scale(0.8)', opacity: '0' }, '70%': { transform: 'scale(1.04)' }, '100%': { transform: 'scale(1)', opacity: '1' } },
        pulseGlow:    { '0%,100%': { boxShadow: '0 0 0 0 rgba(16,185,129,0.3)' }, '50%': { boxShadow: '0 0 0 8px rgba(16,185,129,0)' } },
        wrongShake:   { '0%,100%': { transform: 'translateX(0)' }, '20%': { transform: 'translateX(-6px)' }, '40%': { transform: 'translateX(6px)' }, '60%': { transform: 'translateX(-4px)' }, '80%': { transform: 'translateX(4px)' } },
        shimmer:      { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      animation: {
        sway:         'sway 3.5s ease-in-out infinite',
        bounce_plant: 'bounce_plant 0.55s ease',
        droop:        'droop 0.6s ease',
        'fade-up':    'fadeUp 0.3s ease',
        pop:          'pop 0.4s ease',
        'pulse-glow': 'pulseGlow 2s ease infinite',
        wrongShake:   'wrongShake 0.35s ease',
        shimmer:      'shimmer 2s linear infinite',
      },
    },
  },
  plugins: [],
}
export default config
