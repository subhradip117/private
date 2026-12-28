import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: { extend: {
    colors: { ivory: "#FFF8EF", pink: "#E8B9B7", rose: "#C98282", beige: "#EADCCB", brown: "#49372F" },
    fontFamily: { serif: ["var(--serif)", "serif"], hand: ["var(--hand)", "cursive"], body: ["var(--body)", "serif"] },
  } },
} satisfies Config;
