/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Roboto", 'ui-sans-serif', 'system-ui'],
        content: ["Poppins", 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}
