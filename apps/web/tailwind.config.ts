import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./store/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#070813",
        night: "#0b1024",
        ocean: "#123b7a",
        violet: "#8b5cf6",
        cyan: "#60e7ff",
        paper: "#f8fbff",
        comfort: "#fff7e6"
      },
      boxShadow: {
        glow: "0 0 45px rgba(96, 231, 255, 0.25)",
        soft: "0 24px 70px rgba(7, 8, 19, 0.18)"
      },
      fontFamily: {
        sans: ["Lexend", "Arial", "Roboto", "Verdana", "sans-serif"],
        dyslexic: ["OpenDyslexic", "Lexend", "Verdana", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
