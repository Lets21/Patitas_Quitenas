/** @type {import('tailwindcss').Config} */
// Sistema de diseño Huellitas Quiteñas
// Paleta inspirada en Quito: verde bosque (Pichincha), terracota (tejas del
// centro histórico) y crema cálido. Cada rol tiene un acento propio.
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        xs: '475px',
      },
      colors: {
        // Verde bosque — color de marca
        primary: {
          50: '#EEF6F2',
          100: '#D5EBE0',
          200: '#AED7C3',
          300: '#7DBDA0',
          400: '#4F9F7E',
          500: '#2F7F62',
          600: '#23664F',
          700: '#1C5140',
          800: '#173F33',
          900: '#10302A',
        },
        // Terracota — acento cálido, llamadas a la acción del adoptante
        accent: {
          50: '#FDF3EE',
          100: '#FAE2D6',
          200: '#F4C2AA',
          300: '#EC9C78',
          400: '#E2774D',
          500: '#D15A2F',
          600: '#B44624',
          700: '#8F3720',
          800: '#6E2C1C',
          900: '#4F2016',
        },
        // Crema / avena — fondos
        surface: {
          50: '#FFFDF9',
          100: '#FBF6EE',
          200: '#F5ECDF',
          300: '#ECDDC9',
          400: '#DCC7AA',
          500: '#C2A887',
          600: '#9F8667',
          700: '#7A6550',
          800: '#54463A',
          900: '#2F2822',
        },
        // Gris cálido: reemplaza al gris frío en toda la app
        gray: {
          50: '#FAF8F5',
          100: '#F3F0EB',
          200: '#E6E1D9',
          300: '#D2CBC0',
          400: '#A8A095',
          500: '#7C756B',
          600: '#5D574F',
          700: '#46413B',
          800: '#2E2A26',
          900: '#1D1A17',
          950: '#12100E',
        },
        // Pelota de tenis — acento juguetón
        sun: {
          50: '#FFF9E6',
          100: '#FFF0BF',
          200: '#FFE28A',
          300: '#FCD25A',
          400: '#F7C13A',
          500: '#E9A919',
          600: '#C98A0E',
          700: '#9E6A0F',
          800: '#7A5214',
          900: '#5C3E12',
        },
        // Clínica veterinaria — turquesa clínico
        clinic: {
          50: '#ECF8F8',
          100: '#CFEDEE',
          200: '#A1DADC',
          300: '#69C0C4',
          400: '#33A2A8',
          500: '#0E868D',
          600: '#0A6C73',
          700: '#0B565C',
          800: '#0C4449',
          900: '#0A3236',
        },
        // Administración — noche andina
        night: {
          50: '#F2F1F7',
          100: '#E1DFEC',
          200: '#C3BFD9',
          300: '#9C96C0',
          400: '#7770A6',
          500: '#5B538C',
          600: '#463F70',
          700: '#352F56',
          800: '#24203C',
          900: '#17142A',
          950: '#0E0C1B',
        },
        base: '#FFFFFF',
      },
      fontFamily: {
        // Redondeadas y amigables, como una placa de collar
        sans: ['Nunito', 'system-ui', 'sans-serif'],
        display: ['Fredoka', 'Nunito', 'sans-serif'],
        serif: ['Fredoka', 'Nunito', 'sans-serif'],
        // Notas escritas a mano (álbum de adopción)
        hand: ['Caveat', 'cursive'],
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.5rem',
      },
      spacing: {
        18: '4.5rem',
        88: '22rem',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(47,40,34,.04), 0 4px 16px -4px rgba(47,40,34,.08)',
        lift: '0 2px 4px rgba(47,40,34,.05), 0 18px 40px -12px rgba(47,40,34,.22)',
        glow: '0 0 0 4px rgba(209,90,47,.15)',
        // Efecto "juguete": sombra sólida inferior
        toy: '0 4px 0 0 rgba(29,26,23,.9)',
        'toy-sm': '0 2px 0 0 rgba(29,26,23,.9)',
        sticker: '0 1px 0 rgba(255,255,255,.6) inset, 0 6px 14px -6px rgba(47,40,34,.35)',
      },
      keyframes: {
        'slide-up': {
          from: { transform: 'translateY(24px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        rise: {
          from: { transform: 'translateY(14px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0) rotate(-2deg)' },
          '50%': { transform: 'translateY(-8px) rotate(2deg)' },
        },
        wiggle: {
          '0%,100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        'paw-step': {
          '0%,100%': { opacity: '.15', transform: 'scale(.9)' },
          '50%': { opacity: '1', transform: 'scale(1)' },
        },
        bounce: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        wag: {
          '0%,100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-12deg)' },
          '75%': { transform: 'rotate(12deg)' },
        },
      },
      animation: {
        'slide-up': 'slide-up .35s cubic-bezier(.2,.8,.2,1) both',
        'fade-in': 'fade-in .3s ease-out both',
        rise: 'rise .6s cubic-bezier(.2,.8,.2,1) both',
        float: 'float 6s ease-in-out infinite',
        wag: 'wag .6s ease-in-out',
        wiggle: 'wiggle 2.4s ease-in-out infinite',
        'paw-step': 'paw-step 1.2s ease-in-out infinite',
        hop: 'bounce 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
