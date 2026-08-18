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
        forest: {
          DEFAULT: "#0B3D2E",
          light: "#1A6B4F",
        },
        gold: {
          DEFAULT: "#C9A227",
          light: "#E8A838",
        },
        cream: "#F5F0E1",
        sunset: {
          amber: "#E8A838",
          rose: "#C45C4A",
          deep: "#0B3D2E",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "sunset-gradient":
          "linear-gradient(to top, #0B3D2E 0%, #1A6B4F 25%, #C45C4A 55%, #E8A838 85%, #F5D89A 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
