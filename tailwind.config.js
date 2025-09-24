/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "media",
  content: ["./src/**/*.{js,ts,jsx,tsx}", "./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0078D4",
        ai: "#0078D4",
        bg: "#f3f4f6",
        surface: "#ffffff",
        muted: "#6b7280",
        success: "#16a34a",
        danger: "#ef4444",
      },
      keyframes: {
        pulseSpeak: {
          "0%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.02)", opacity: "0.9" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        "speak-pulse": "pulseSpeak 1.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
