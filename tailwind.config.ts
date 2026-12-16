import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0A",
        paper: "#F4F1EC",
        signal: "#8B0A14",
        "signal-hover": "#6B0710",
        "bright-red": "#C8101A",
        maroon: "#4A0A10",
        graphite: "#8A8A8A",
      },
    },
  },
  plugins: [],
};

export default config;
