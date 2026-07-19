/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1E33",
        canvas: "#F5F8FC",
        panel: "#FFFFFF",
        accent: "#2F6FED",
        "accent-soft": "#E4EDFC",
        pulse: "#17B899",
        critical: "#E0483E",
        "critical-soft": "#FBEAE9",
        warning: "#D98A2B",
        "warning-soft": "#FBF1E1",
        line: "#DCE4F0",
        muted: "#5B6B85",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        glass: "0 8px 32px -12px rgba(11, 30, 51, 0.18)",
      },
    },
  },
  plugins: [],
};
