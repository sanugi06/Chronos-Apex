export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {

      colors: {
        onyx: "#0D0D0D",
        slate: "#1E1E1E",
        pearl: "#F5F5F5",
        accent: "#E11D48"
      },

      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans: ["Inter", "sans-serif"]
      }

    },
  },
  plugins: [],
}