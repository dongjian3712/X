/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
    },
    extend: {
      colors: {
        ink: {
          950: "#070708",
          900: "#0A0A0B",
          800: "#0F0F12",
          700: "#131316",
          600: "#1A1A1F",
          500: "#23232A",
          400: "#2E2E36",
          300: "#3D3D47",
        },
        bone: {
          50: "#FBFBF8",
          100: "#F4F4F1",
          200: "#E6E6E0",
          300: "#C7C7BD",
          400: "#9A9A95",
          500: "#737370",
          600: "#5A5A55",
          700: "#3F3F3B",
        },
        signal: {
          DEFAULT: "#E8FF8B",
          50: "#F8FFE0",
          100: "#F2FFB8",
          200: "#E8FF8B",
          300: "#D6F25B",
          400: "#BEE333",
          500: "#9DCB1A",
        },
        coral: {
          DEFAULT: "#FF6B4A",
          400: "#FF8770",
          500: "#FF6B4A",
          600: "#E0532E",
        },
        violet: {
          accent: "#8B5CF6",
        },
      },
      fontFamily: {
        display: ['"Fraunces"', '"Noto Sans SC"', "ui-serif", "Georgia", "serif"],
        sans: ['"Inter Tight"', '"Noto Sans SC"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        cn: ['"Noto Sans SC"', '"Inter Tight"', "system-ui", "sans-serif"],
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem" }],
        "display-xl": ["clamp(3.75rem, 9vw, 9.5rem)", { lineHeight: "0.92", letterSpacing: "-0.04em" }],
        "display-lg": ["clamp(2.75rem, 6vw, 5.75rem)", { lineHeight: "0.95", letterSpacing: "-0.035em" }],
        "display-md": ["clamp(2rem, 4vw, 3.5rem)", { lineHeight: "1.02", letterSpacing: "-0.025em" }],
        "display-sm": ["clamp(1.5rem, 2.4vw, 2.25rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      },
      borderRadius: {
        pill: "999px",
        card: "20px",
        chunk: "6px",
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      animation: {
        "drift-slow": "drift 24s linear infinite",
        "drift-slower": "drift 40s linear infinite",
        "marquee": "marquee 30s linear infinite",
        "rise": "rise 0.8s cubic-bezier(0.16, 1, 0.3, 1) both",
        "rise-soft": "rise 1.2s cubic-bezier(0.16, 1, 0.3, 1) both",
        "scan": "scan 3.6s linear infinite",
        "blink": "blink 1.1s steps(2) infinite",
        "pulse-ring": "pulseRing 2.4s ease-out infinite",
      },
      keyframes: {
        drift: {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(80px,80px,0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        blink: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.95)", opacity: "0.7" },
          "70%": { transform: "scale(1.4)", opacity: "0" },
          "100%": { transform: "scale(1.4)", opacity: "0" },
        },
      },
      backgroundImage: {
        "noise":
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        "diag":
          "repeating-linear-gradient(135deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 8px)",
      },
    },
  },
  plugins: [],
};
