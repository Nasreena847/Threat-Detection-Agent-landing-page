/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        croo: "#6CFF5B",
        graphite: "#090d0b",
        panel: "rgba(255, 255, 255, 0.07)",
      },
      boxShadow: {
        glow: "0 0 36px rgba(108, 255, 91, 0.22)",
        "glow-sm": "0 0 18px rgba(108, 255, 91, 0.2)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "security-grid":
          "linear-gradient(rgba(108,255,91,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(108,255,91,0.08) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
