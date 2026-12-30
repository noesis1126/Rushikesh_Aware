/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: { paper: "#f4f3f1", ink: "#141417", accent: "#5c6066", muted: "#5d5d66", line: "#d9d7d3" },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', "sans-serif"],
        sans: ['"Instrument Sans Variable"', "sans-serif"],
      },
    },
  },
};
