import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import solid from "@astrojs/solid-js";
import prism from "rehype-prism-plus";
import partytown from "@astrojs/partytown";
import tailwindcss from "@tailwindcss/vite";

const postsDir = fileURLToPath(
  new URL("./src/content/posts", import.meta.url)
);

function hasMdxFiles(dir) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return false;
  }
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (hasMdxFiles(path.join(dir, entry.name))) return true;
    } else if (entry.isFile() && entry.name.endsWith(".mdx")) {
      return true;
    }
  }
  return false;
}

const hasPosts = hasMdxFiles(postsDir);

// https://astro.build/config
export default defineConfig({
  site: "https://www.gangeshwark.com",
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@": "/src",
      },
    },
  },
  markdown: {
    syntaxHighlight: false,
    processor: unified({ rehypePlugins: [prism] }),
  },
  prefetch: true,
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => {
        if (hasPosts) return true;
        const { pathname } = new URL(page);
        return pathname !== "/blog/" && pathname !== "/blog";
      },
    }),
    solid(),
    partytown({
      // Adds dataLayer.push as a forwarding-event.
      config: {
        forward: ["dataLayer.push"],
      },
    }),
  ],
});
