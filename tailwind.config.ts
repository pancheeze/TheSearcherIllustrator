import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        fg: "var(--fg)",
        muted: "var(--muted)",
        card: "var(--card)",
        line: "var(--line)",
        accent: "var(--accent)",
        "accent-hover": "var(--accent-hover)",
        "accent-bright": "var(--accent-bright)",
        focus: "var(--focus)",
        ink: "var(--ink)",
        paper: "var(--paper)",
        signal: "var(--accent)",
        "signal-hover": "var(--accent-hover)",
        "bright-red": "var(--accent-bright)",
        maroon: "var(--maroon)",
        graphite: "var(--muted)",
      },
    },
  },
  plugins: [],
};

export default config;
