/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f0f7',   // Azul muy claro
          100: '#cce0ef',  // Azul claro
          200: '#99c2df',  // Azul más claro
          300: '#66a3cf',  // Azul medio-claro
          400: '#3385bf',  // Azul medio
          500: '#004589',  // Azul institucional principal (rgb(0,69,137))
          600: '#003a73',  // Azul más oscuro
          700: '#002e5c',  // Azul oscuro
          800: '#002346',  // Azul muy oscuro
          900: '#001730',  // Azul casi negro
        },
        secondary: {
          50: '#fffef0',
          100: '#fffce0',
          200: '#fff9c2',
          300: '#fff6a3',
          400: '#fff385',
          500: '#ffed00',  // Amarillo institucional
          600: '#e6d500',
          700: '#ccbd00',
          800: '#b3a600',
          900: '#998e00',
        },
      },
    },
  },
  plugins: [],
}
