import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        night: "#080B10",
        panel: "#111722",
        accent: "#79A7FF",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "ui-sans-serif", "system-ui"],
      },
      boxShadow: {
        soft: "0 24px 90px rgba(0,0,0,.28)",
      },
    },
  },
  plugins: [],
};
export default config;
