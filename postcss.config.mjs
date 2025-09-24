/** Minimal PostCSS config — only autoprefixer to avoid loading Tailwind PostCSS plugin in this environment */
import autoprefixer from "autoprefixer";

const config = {
  plugins: {
    autoprefixer: {},
  },
};

export default config;
