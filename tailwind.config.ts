import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // palet DigitaLink
        brand: { DEFAULT: "#0111BC", dark: "#010A7A", soft: "#ECEFFF", pale: "#D4DAFF", mist: "#C9D0FF" },
        lime: { DEFAULT: "#37FF21", ink: "#04140A" },
        ink: { DEFAULT: "#0B1240", body: "#3A4470", muted: "#5A638C", faint: "#8B93B8" },
        canvas: "#F3F5FB",
        line: { DEFAULT: "#EEF0F7", strong: "#D3D9EC" },
        ok: { DEFAULT: "#0D6B00", soft: "#E9FFE5" },
        warn: { DEFAULT: "#C2410C", soft: "#FFF1E6", ink: "#8A3300", dot: "#EA7A00" },
        danger: { DEFAULT: "#B42318", soft: "#FFEDEA", solid: "#D92D20" },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        lift: "0 10px 28px rgba(1,17,188,0.10)",
        soft: "0 2px 10px rgba(1,17,188,0.06)",
        modal: "0 20px 50px rgba(11,18,64,0.3)",
      },
    },
  },
  plugins: [],
};
export default config;
