import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import math from "remark-math";
import katex from "rehype-katex";
export default defineConfig({
  site: "https://marcos-ab-nolasco.github.io",
  base: "/eu/",
  trailingSlash: "always",
  markdown: {
    processor: unified({ remarkPlugins: [math], rehypePlugins: [katex] }),
  },
  vite: {
    server: {
      fs: {
        deny: [
          "**/assets/portraits/**",
          "**/privado/**",
          "**/.env*",
          "**/*.{crt,pem}",
          "**/.git/**",
        ],
      },
    },
  },
});
