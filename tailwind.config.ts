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
        "plum-noir": {
          50: "hsl(var(--plum-noir-50))",
          100: "hsl(var(--plum-noir-100))",
          200: "hsl(var(--plum-noir-200))",
          300: "hsl(var(--plum-noir-300))",
          400: "hsl(var(--plum-noir-400))",
          500: "hsl(var(--plum-noir-500))",
          600: "hsl(var(--plum-noir-600))",
          700: "hsl(var(--plum-noir-700))",
          800: "hsl(var(--plum-noir-800))",
          900: "hsl(var(--plum-noir-900))",
          950: "hsl(var(--plum-noir-950))",
        },
        jade: {
          50: "hsl(var(--jade-50))",
          100: "hsl(var(--jade-100))",
          200: "hsl(var(--jade-200))",
          300: "hsl(var(--jade-300))",
          400: "hsl(var(--jade-400))",
          500: "hsl(var(--jade-500))",
          600: "hsl(var(--jade-600))",
          700: "hsl(var(--jade-700))",
          800: "hsl(var(--jade-800))",
          900: "hsl(var(--jade-900))",
          950: "hsl(var(--jade-950))",
        },
        persimmon: {
          50: "hsl(var(--persimmon-50))",
          100: "hsl(var(--persimmon-100))",
          200: "hsl(var(--persimmon-200))",
          300: "hsl(var(--persimmon-300))",
          400: "hsl(var(--persimmon-400))",
          500: "hsl(var(--persimmon-500))",
          600: "hsl(var(--persimmon-600))",
          700: "hsl(var(--persimmon-700))",
          800: "hsl(var(--persimmon-800))",
          900: "hsl(var(--persimmon-900))",
          950: "hsl(var(--persimmon-950))",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        logo: ["var(--font-logo)", "cursive"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-in-out",
        "slide-up": "slideUp 0.6s ease-out",
        "slide-down": "slideDown 0.6s ease-out",
        "scale-in": "scaleIn 0.5s ease-out",
        "mesh-move": "meshMove 20s ease infinite",
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideDown: {
          "0%": { transform: "translateY(-20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.9)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        meshMove: {
          "0%, 100%": { backgroundPosition: "0% 0%" },
          "50%": { backgroundPosition: "100% 100%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.5", filter: "blur(20px)" },
          "50%": { opacity: "0.8", filter: "blur(30px)" },
        },
      },
      backdropBlur: {
        xs: "2px",
        "2xl": "24px",
        "3xl": "32px",
        "4xl": "48px",
      },
    },
  },
  plugins: [],
};

export default config;
