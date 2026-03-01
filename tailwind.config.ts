import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        portal: {
          bg: "#0f1419",
          card: "#1a2332",
          border: "#2d3a4f",
          muted: "#64748b",
          accent: "#3b82f6",
          success: "#22c55e",
          warning: "#f59e0b",
        },
      },
    },
  },
  plugins: [],
};

export default config;
