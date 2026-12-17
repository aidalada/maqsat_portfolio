import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        asphalt: {
          DEFAULT: "#121417",
          surface: "#181B20",
          elevated: "#1F242B",
          border: "#2A303A",
        },
        chalk: {
          DEFAULT: "#F5F4F0",
          muted: "#EAE7DF",
          card: "#FFFFFF",
          border: "#DCD7CB",
        },
        court: {
          DEFAULT: "#FF5500",
          hover: "#E64D00",
          soft: "rgba(255, 85, 0, 0.14)",
        },
        volt: {
          DEFAULT: "#C8FF00",
          hover: "#B5E600",
          soft: "rgba(200, 255, 0, 0.14)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        tactical: "0 20px 50px -15px rgba(0, 0, 0, 0.45)",
        card: "0 12px 32px -12px rgba(18, 20, 23, 0.12)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
