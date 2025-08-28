/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "hsl(220 100% 50%)",
          foreground: "hsl(0 0% 100%)",
        },
        accent: {
          DEFAULT: "hsl(160 100% 40%)",
          foreground: "hsl(0 0% 100%)",
        },
        background: "hsl(220 20% 98%)",
        surface: "hsl(0 0% 100%)",
        text: {
          primary: "hsl(220 15% 25%)",
          secondary: "hsl(220 15% 50%)",
        },
        border: "hsl(220 15% 90%)",
        destructive: "hsl(0 84% 60%)",
        muted: "hsl(210 40% 96%)",
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
        xl: "16px",
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        xxl: "32px",
      },
      boxShadow: {
        card: "0 4px 12px hsla(220, 15%, 25%, 0.08)",
        "focus-ring": "0 0 0 3px hsl(160 100% 40% / 0.6)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 200ms cubic-bezier(0.4, 0, 0.2, 1)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
}