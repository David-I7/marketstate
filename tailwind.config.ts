import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/layout/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  plugins: [],
  darkMode: "selector",
  theme: {
    extend: {
      fontFamily: {
        regular: ["var(--font-regular)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
      },
      brightness: {
        "85": "85%",
      },
      boxShadow: {
        search: "inset 0 2px 4px rgba(0, 0, 0, 0.15)",
        "level-2":
          "0 4px 8px 3px rgba(0, 0, 0, 0.15), 0 1px 3px 0px rgba(0, 0, 0, 0.3)",
        "level-1":
          "0 2px 6px 2px rgba(0, 0, 0, 0.15), 0 1px 2px 0px rgba(0, 0, 0, 0.3)",
      },
      colors: {
        primary: "#2d5dff",
        primary100: "#CBD6FF",
        secondary: "#333",
        "price-increasing": "#13BE49",
        "price-decreasing": "#E00033",
        "price-increasing-large": "#387920",
        "price-decreasing-large": "#AD1F3F",
        "price-neutral": "#777",
        yellow: "#EECB53",
        "primary-container": "#96aeff",
        "secondary-container": "#999999",
        "error-container": "#ffcad6",
        "success-container": "#d8ffca",
        surface: "#f2f5ff",
        "surface-container-lowest": "#fff",
        "surface-container-low": "#f2f2f2",
        "surface-container-normal": "#e5e5e5",
        "surface-container-high": "#cccccc",
        "surface-container-highest": "#999999",

        "on-primary": "white",
        "on-primary-container": "#2245bf",
        "on-secondary": "white",
        "on-surface-body": "#333",
        "on-surface-body-varient-low": "#666666",
        "on-surface-body-varient-lowest": "#999999",
        "on-surface-heading": "#0d0d0d",
        "on-surface-heading-varient": "#262626",
        "on-disabled": "#666",

        "outline-normal": "#666666",
        "outline-varient": "#dddddd",
        "outline-varient-lowest": "#f2f2f2",

        "inverse-surface": "#0b1740",
        "inverse-on-surface": "#f2f2f2",
        "inverse-on-surface-varient": "#cccccc",
        "inverse-primary": "#96aeff",

        hover: "rgba(0,0,0,0.15)",
        "hover-varient": "#f8fafd",
        disabled: "#cccccc",

        dark: {},
      },
    },
  },
};
export default config;
