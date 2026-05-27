import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "yellow-f-9-b-800": "#F9B800",
        "dark-262626": "#262626ff",
        "white-fffaeb": "#FFFAEB",
        white: "#FFF",
        divider: "rgba(38, 38, 38, 0.12)",
        "white-12-ffffff": "rgba(255, 255, 255, 0.12)",
      },

      fontFamily: {
        sans: ["Geist", "Geist Fallback", "sans-serif"],
        mono: ["Geist Mono", "Geist Mono Fallback", "monospace"],
        segoe: ['"Segoe UI"', "system-ui", "sans-serif"],
      },
      fontSize: {
        "xs1": ["10px", { lineHeight: "12px" }],
        xs: ["12px", { lineHeight: "16px" }],
        sm: ["14px", { lineHeight: "20px" }],
        base: ["16px", { lineHeight: "24px" }],
        lg: ["18px", { lineHeight: "28px" }],
        xl: ["20px", { lineHeight: "28px" }],
        "20.5xl": ["22px", { lineHeight: "30px" }],
        "2xl": ["24px", { lineHeight: "32px" }],
        "3xl": ["30px", { lineHeight: "36px" }],
        "3.5xl": ["32px", { lineHeight: "36px" }],
        "4xl": ["36px", { lineHeight: "40px" }],
        "4.5xl": ["40px", { lineHeight: "40px" }],
        "5xl": ["48px", { lineHeight: "48px" }],
        "5.5xl": ["50px", { lineHeight: "56px" }],
        "5.6xl": ["56px", { lineHeight: "56px" }],
        "6xl": ["60px", { lineHeight: "60px" }],
        "6.5xl": ["66px", { lineHeight: "66px" }],
        "7xl": ["72px", { lineHeight: "72px" }],
        "7.5xl": ["80px", { lineHeight: "90px" }],
        "8xl": ["96px", { lineHeight: "96px" }],
        "9xl": ["128px", { lineHeight: "128px" }],
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        // xl: "1920px",
        "2xl": "1536px",
      },
    },
  },
  plugins: [],
};

export default config;
