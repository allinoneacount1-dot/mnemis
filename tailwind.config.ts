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
        "bg-void": "#07070B",
        "bg-surface": "#11111A",
        "bg-surface-2": "#1A1A26",
        "border-hairline": "#23232F",
        "gold-verified": "#E8B854",
        "pink-live": "#FF3D7E",
        "text-primary": "#ECECF2",
        "text-muted": "#8A8A9E",
        "success-calibrated": "#4ADE80",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      letterSpacing: {
        "ultra-wide": "0.25em",
      },
    },
  },
  plugins: [],
};

export default config;
